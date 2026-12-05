// Environnement du build : « production » (racine du site) ou « develop » (site de test, sous /develop/).
// Fixé par la CI au moment du build (VITE_APP_ENV, VITE_COMMIT).
export const IS_DEVELOP = import.meta.env.VITE_APP_ENV === "develop";
export const COMMIT = (import.meta.env.VITE_COMMIT ?? "").slice(0, 7);
