const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const uploadRoot = path.join(__dirname, "..", "uploads");
const imageExtensions = new Set([".jpg", ".jpeg", ".png"]);
const skipDirectories = new Set(["cache"]);

async function convertFile(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (!imageExtensions.has(ext)) return;

  const baseName = path.basename(filePath, ext);
  const outputPath = path.join(path.dirname(filePath), `${baseName}.avif`);

  if (fs.existsSync(outputPath)) {
    return;
  }

  try {
    await sharp(filePath)
      .rotate()
      .resize({ width: 1920, height: 1920, fit: "inside", withoutEnlargement: true })
      .avif({ quality: 65, effort: 5 })
      .toFile(outputPath);

    console.log(`Converted: ${path.relative(uploadRoot, filePath)} -> ${path.relative(uploadRoot, outputPath)}`);
  } catch (error) {
    console.error(`Failed to convert: ${filePath}`);
    console.error(error.message);
  }
}

async function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (skipDirectories.has(entry.name)) continue;
      await walk(fullPath);
      continue;
    }

    if (entry.isFile()) {
      await convertFile(fullPath);
    }
  }
}

async function main() {
  if (!fs.existsSync(uploadRoot)) {
    console.log(`Uploads folder not found: ${uploadRoot}`);
    return;
  }

  await walk(uploadRoot);
  console.log("AVIF conversion complete.");
}

main().catch((error) => {
  console.error("AVIF conversion failed:", error);
  process.exit(1);
});
