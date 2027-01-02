import { createClient } from "@supabase/supabase-js";
const corsHeaders: Record<string,string> = {};
import { handleDeletion } from './deletion-handler';

export const handleDeleteAccount = (req: Request) => handleDeletion(req, {
  authenticate: async (authorization) => {
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_ANON_KEY"];
    if (!url || !key) throw new Error('Missing configuration');
    const client = createClient(url, key, { global: { headers: { Authorization: authorization } }, auth: { persistSession: false } });
    const { data, error } = await client.auth.getUser();
    return error ? null : data.user?.id ?? null;
  },
  erase: async (userId, deleteAccount) => {
    const client = adminClient();
    const { error } = await client.rpc('erase_user_financial_data', { _user_id: userId, _delete_account: deleteAccount });
    if (error) throw error;
  },
  deleteAccount: async (userId) => {
    const { error } = await adminClient().auth.admin.deleteUser(userId);
    if (error) throw error;
  },
}, corsHeaders);

function adminClient() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_SERVICE_ROLE_KEY"];
  if (!url || !key) throw new Error('Missing configuration');
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
