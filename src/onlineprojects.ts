// #401 Un projet Supabase par environnement : les essais sur develop ne touchent jamais les données des joueurs.
// Clés publishable : publiques par nature, la sécurité est dans les règles SQL (supabase/migrations).
// Jamais de clé « sb_secret_ » / service_role ni de mot de passe ici.
export const PROJECTS = {
  prod: { url: "https://mielkpvzofnwrbiexvtr.supabase.co", key: "sb_publishable_jK7jNJ3vMs2nGWHwOH3_Ew_W2KiYD3D" },
  develop: { url: "https://otizckuarxsuxmwsznra.supabase.co", key: "sb_publishable_jlgbr-PMVV3Awe3A0ROOiQ_gQwaaqMV" },
};
