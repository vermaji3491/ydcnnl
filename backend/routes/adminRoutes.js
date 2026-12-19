const router = require("express").Router();
const { getAuthClient, getSupabase } = require("../config/db");
const protect = require("../middleware/auth");
const { countRows } = require("../lib/database");

router.post("/login", async (req, res) => {
  const email = req.body.email?.trim().toLowerCase();
  const password = req.body.password || "";
  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Email and password are required." });
  }

  const { data, error } = await getAuthClient().auth.signInWithPassword({ email, password });
  if (error || !data.user || !data.session) {
    return res.status(401).json({ success: false, message: "Invalid email or password." });
  }

  const { data: admin, error: adminError } = await getSupabase()
    .from("admin_users")
    .select("id, display_name")
    .eq("id", data.user.id)
    .maybeSingle();
  if (adminError) throw adminError;
  if (!admin) {
    return res.status(403).json({ success: false, message: "Administrator access is required." });
  }

  return res.json({
    success: true,
    token: data.session.access_token,
    admin: {
      id: admin.id,
      name: admin.display_name || data.user.user_metadata?.display_name || data.user.email,
      email: data.user.email,
    },
  });
});

router.get("/me", protect, (req, res) => {
  res.json({ success: true, admin: req.admin });
});

router.get("/dashboard", protect, async (_req, res) => {
  const tables = {
    Admission: "admissions",
    Contact: "contact_messages",
    Notice: "notices",
    Gallery: "gallery_items",
    Achievement: "achievements",
    Fee: "fees",
    IndustrialVisit: "industrial_visits",
    NSSActivity: "nss_activities",
    Course: "courses",
    Event: "events",
  };
  const entries = await Promise.all(
    Object.entries(tables).map(async ([name, table]) => [name, await countRows(table)])
  );
  res.json({ success: true, stats: Object.fromEntries(entries) });
});

module.exports = router;
