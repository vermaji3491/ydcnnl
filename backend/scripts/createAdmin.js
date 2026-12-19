require("dotenv").config();
const { getSupabase } = require("../config/db");

async function createAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in the backend environment.");
  }

  const supabase = getSupabase();
  const displayName = "Yaduvanshi Administrator";
  const { data, error } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { display_name: displayName },
  });
  if (error) throw error;

  const { error: adminError } = await supabase
    .from("admin_users")
    .upsert({ id: data.user.id, display_name: displayName });
  if (adminError) {
    const { error: rollbackError } = await supabase.auth.admin.deleteUser(data.user.id);
    if (rollbackError) {
      console.error("Could not remove the newly created Auth user after admin registration failed:", rollbackError);
    }
    throw adminError;
  }

  console.log(`Supabase administrator created: ${email}`);
}

createAdmin().catch((error) => {
  console.error("Admin creation failed:", error.message);
  process.exitCode = 1;
});
