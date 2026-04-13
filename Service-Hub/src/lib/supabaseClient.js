import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://adkbknibqigmwtgyrymw.supabase.co';   // ← Must end with .co
const supabaseAnonKey = 'sb_publishable_E0PSbjTrR3LC8XHEZlyTWw_HoLFiulD';                     // ← Full anon key

export const supabase = createClient(supabaseUrl, supabaseAnonKey);