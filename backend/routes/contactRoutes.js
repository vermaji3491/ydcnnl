const router = require("express").Router();
const { insertRow } = require("../lib/database");

router.post("/", async (req, res) => {
  const contact = await insertRow("contact_messages", req.body);
  res.status(201).json({
    success: true,
    message: "Message submitted successfully",
    contact,
  });
});

module.exports = router;
