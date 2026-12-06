// Jeu hors ligne (#117) : enregistre le service worker (build seulement) et demande au navigateur de garder les données.

export function startOffline() {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      /* navigation privée, ou service worker refusé : le jeu marche en ligne comme avant */
    });
  });
  // Progression, notions, profil : moins de risque que le navigateur les efface pour faire de la place
  navigator.storage?.persist?.().catch(() => undefined);
}
