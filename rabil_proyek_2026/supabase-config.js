// Isi dengan Project URL dan anon/public key dari Supabase.
// Jangan pernah memasukkan service_role key ke website publik.
window.SUPABASE_URL =  "https://xidrzacqluguucbqjumt.supabase.co";
window.SUPABASE_ANON_KEY ="sb_publishable_i_J0pi0EqG1hBqyFrohiZA_0ckQYkHQ";

if (window.supabase &&
    window.SUPABASE_URL !== "https://xidrzacqluguucbqjumt.supabase.co" &&
    window.SUPABASE_ANON_KEY !== "sb_publishable_i_J0pi0EqG1hBqyFrohiZA_0ckQYkHQ") {
    window.kadoSupabase = window.supabase.createClient(
        window.SUPABASE_URL,
        window.SUPABASE_ANON_KEY
    );
} else {
    console.warn("Supabase belum diatur. Lengkapi supabase-config.js terlebih dahulu.");
}
