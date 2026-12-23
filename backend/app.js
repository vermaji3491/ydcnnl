const express = require("express");
const cors = require("cors");

const app = express();

app.use(
  cors({
    origin: (process.env.CLIENT_URL || "http://localhost:5173")
      .split(",")
      .map((origin) => origin.trim()),
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req, res) => {
  res.json({ success: true, message: "Yaduvanshi College Backend is running" });
});

app.use("/api/admissions", require("./routes/admissionRoutes"));
app.use("/api/recruitments", require("./routes/recruitmentRoutes"));
app.use("/api/contact", require("./routes/contactRoutes"));
app.use("/api/admin/google-sheets", require("./routes/googleSheetsAdminRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/achievements", require("./routes/achievementRoutes"));
app.use("/api/notices", require("./routes/noticeRoutes"));
app.use("/api/gallery", require("./routes/galleryRoutes"));
app.use("/api/fees", require("./routes/feeRoutes"));
app.use("/api/industrial-visits", require("./routes/industrialVisitRoutes"));
app.use("/api/nss-activities", require("./routes/nssActivityRoutes"));
app.use("/api/courses", require("./routes/courseRoutes"));
app.use("/api/events", require("./routes/eventRoutes"));

app.use((error, _req, res, _next) => {
  console.error("Server error:", error);

  if (error.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({
      success: false,
      message: "Uploaded document must be 5 MB or smaller.",
    });
  }

  const clientErrorCodes = new Set(["22P02", "23502", "23503", "23505", "23514"]);
  const status = error.status || (clientErrorCodes.has(error.code) ? 400 : 500);
  return res.status(status).json({
    success: false,
    message: status < 500 ? error.message : "Something went wrong.",
  });
});

module.exports = app;
