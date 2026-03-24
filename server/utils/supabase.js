const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.warn('Supabase not configured - check server/.env');
}

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;
