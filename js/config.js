/* =========================================================
   CONEXIÓN A LA BASE DE DATOS ONLINE (Supabase)
   Si url y anonKey están vacíos, la app funciona en modo local
   (datos guardados solo en el navegador).
   La "anon key" es pública por diseño: la seguridad la dan las
   reglas (RLS) definidas en supabase/esquema.sql y el login.
   ========================================================= */
const SUPABASE_CONFIG = {
  url: 'https://sscognbmmldfrmeqfahj.supabase.co',
  anonKey: 'sb_publishable_q881JZ2Cqaeu8vq8w9oJfA_UroKrry3'
};
