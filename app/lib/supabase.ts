import { createClient } from '@supabase/supabase-js';

// Pegamos as chaves
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Se as chaves sumirem, a gente joga um erro bonito na tela para você saber
if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('⚠️ Faltando Chaves do Supabase! O arquivo .env.local está na pasta certa?');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);