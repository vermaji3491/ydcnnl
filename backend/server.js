const dotenv = require("dotenv");
dotenv.config();

const app = require("./app");
const { connectSupabase } = require("./config/db");
const {
  startGoogleSheetsSyncWorker,
  stopGoogleSheetsSyncWorker,
} = require("./lib/submissionSheetSync");

async function startServer() {
  await connectSupabase();
  const port = Number(process.env.PORT) || 5000;
  const server = app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
  server.on("close", stopGoogleSheetsSyncWorker);
  startGoogleSheetsSyncWorker();
  return server;
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error("Backend startup failed:", error.message);
    process.exitCode = 1;
  });
}

module.exports = { startServer };
