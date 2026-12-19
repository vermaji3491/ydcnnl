const { createClient } = require("@supabase/supabase-js");

let supabase;
let authClient;

function getProjectUrl() {
  const url = process.env.SUPABASE_URL;
  if (!url) throw new Error("SUPABASE_URL must be set.");
  return url;
}

function getSupabase() {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceRoleKey) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY must be set on the backend.");
  }

  if (!supabase) {
    supabase = createClient(getProjectUrl(), serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }
  return supabase;
}

function getAuthClient() {
  const publicKey = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!publicKey) {
    throw new Error("SUPABASE_ANON_KEY or SUPABASE_PUBLISHABLE_KEY must be set.");
  }

  if (!authClient) {
    authClient = createClient(getProjectUrl(), publicKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }
  return authClient;
}

async function connectSupabase() {
  getAuthClient();
  const { error } = await getSupabase().from("admin_users").select("id").limit(1);
  if (error) {
    throw new Error(`Supabase connection/schema check failed: ${error.message}`);
  }
  console.log("Supabase connected.");
}

module.exports = { connectSupabase, getAuthClient, getSupabase };