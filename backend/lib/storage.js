const path = require("node:path");
const { randomUUID } = require("node:crypto");
const { getSupabase } = require("../config/db");

async function uploadFile(file, bucket, folder) {
  const extension = path.extname(file.originalname).toLowerCase();
  const objectPath = `${folder}/${randomUUID()}${extension}`;
  const { error } = await getSupabase()
    .storage.from(bucket)
    .upload(objectPath, file.buffer, { contentType: file.mimetype, upsert: false });
  if (error) throw error;

  const metadata = {
    originalName: file.originalname,
    fileName: path.basename(objectPath),
    filePath: objectPath,
    storagePath: objectPath,
    bucket,
    mimeType: file.mimetype,
    size: file.size,
  };

  if (bucket !== "applications") {
    const { data } = getSupabase().storage.from(bucket).getPublicUrl(objectPath);
    metadata.filePath = data.publicUrl;
  }
  return metadata;
}

async function getSignedFileUrl(file) {
  if (!file?.bucket || !file.storagePath) return file?.filePath || "";
  const { data, error } = await getSupabase()
    .storage.from(file.bucket)
    .createSignedUrl(file.storagePath, 60 * 60);
  if (error) throw error;
  return data.signedUrl;
}

async function removeStoredFile(file) {
  if (!file?.bucket || !file.storagePath) return;
  const { error } = await getSupabase().storage.from(file.bucket).remove([file.storagePath]);
  if (error) throw error;
}

module.exports = { getSignedFileUrl, removeStoredFile, uploadFile };
