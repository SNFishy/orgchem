// Supabase project for the online features (friends and leaderboards).
// The anon key is meant to be public: the database's row-level security rules decide what it can do.
// Leave both empty to turn the online features off. VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY override them in development.
const PROJECT_URL = "";
const ANON_KEY = "";
export const SUPABASE_URL: string = import.meta.env.VITE_SUPABASE_URL || PROJECT_URL;
export const SUPABASE_ANON_KEY: string = import.meta.env.VITE_SUPABASE_ANON_KEY || ANON_KEY;
export const onlineConfigured = () => !!(SUPABASE_URL && SUPABASE_ANON_KEY);
