// Project Settings -> API: Project URL en publishable key.
const SUPABASE_URL = 'https://ilxcnuhpdxpprgjdjnhe.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_OWt8IMY8TZfY4BONfD25Lg_Goit04DI';

let _sb = null;
function getSupabase() {
  if (!_sb) _sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  return _sb;
}
