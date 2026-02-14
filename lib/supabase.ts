import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing Supabase environment variables');
}

// We use the Service Role key for admin/backend operations (like create user, verify)
// Be careful not to expose this client to the browser if using Service Role Key.
export const supabase = createClient(supabaseUrl, supabaseKey);
