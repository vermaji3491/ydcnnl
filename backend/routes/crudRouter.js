const express = require("express");
const protect = require("../middleware/auth");
const upload = require("../middleware/upload");
const { deleteRow, insertRow, selectRows, updateRow } = require("../lib/database");
const { removeStoredFile, uploadFile } = require("../lib/storage");

function createCrudRouter({
  table,
  plural,
  singular,
  publicFilters,
  publicOrder,
  publicAscending = false,
  adminOrder = publicOrder,
  adminAscending = false,
  normalize = (body) => body,
  serialize = (row) => row,
  imageBucket,
}) {
  const router = express.Router();

  router.get("/", async (_req, res) => {
    const rows = await selectRows(table, {
      filters: publicFilters,
      order: publicOrder,
      ascending: publicAscending,
    });
    res.json({ success: true, [plural]: rows.map(serialize) });
  });

  if (publicFilters) {
    router.get("/admin", protect, async (_req, res) => {
      const rows = await selectRows(table, { order: adminOrder, ascending: adminAscending });
      res.json({ success: true, [plural]: rows.map(serialize) });
    });
  }

  const receiveImage = imageBucket ? upload.single("image") : (_req, _res, next) => next();
  router.post("/", protect, receiveImage, async (req, res) => {
    const storedFile = req.file ? await uploadFile(req.file, imageBucket, table) : null;
    try {
      const row = await insertRow(table, normalize(req.body, storedFile));
      res.status(201).json({ success: true, [singular]: serialize(row) });
    } catch (error) {
      if (storedFile) await removeStoredFile(storedFile);
      throw error;
    }
  });

  router.put("/:id", protect, receiveImage, async (req, res) => {
    const storedFile = req.file ? await uploadFile(req.file, imageBucket, table) : null;
    try {
      const row = await updateRow(table, req.params.id, normalize(req.body, storedFile));
      if (!row) {
        if (storedFile) await removeStoredFile(storedFile);
        return res.status(404).json({ success: false, message: `${singular} not found.` });
      }
      res.json({ success: true, [singular]: serialize(row) });
    } catch (error) {
      if (storedFile) await removeStoredFile(storedFile);
      throw error;
    }
  });

  router.delete("/:id", protect, async (req, res) => {
    const deleted = await deleteRow(table, req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: `${singular} not found.` });
    }
    res.json({ success: true });
  });

  return router;
}

module.exports = createCrudRouter;
