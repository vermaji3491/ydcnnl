const { getSupabase } = require("../config/db");

async function protect(req, res, next) {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, message: "Authentication required." });
  }

  const { data, error } = await getSupabase().auth.getUser(header.slice(7));
  if (error || !data.user) {
    return res.status(401).json({ success: false, message: "Invalid or expired admin token." });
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

  req.admin = {
    id: admin.id,
    name: admin.display_name || data.user.user_metadata?.display_name || data.user.email,
    email: data.user.email,
  };
  return next();
}

module.exports = protect;
