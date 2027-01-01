// Geste retour d'Android (et Échap) : il ferme d'abord la fenêtre ouverte, avant de quitter l'écran.
// Les <dialog> modales le font déjà seules ; ceci sert aux panneaux qui n'en sont pas. Sans CloseWatcher, rien ne change.
interface Watcher {
  onclose: (() => void) | null;
  destroy(): void;
}

/** Renvoie de quoi lâcher le geste. Il est aussi lâché dès que `el` quitte la page. */
export function closeOnBack(el: Element, close: () => void): () => void {
  const CW = (window as { CloseWatcher?: new () => Watcher }).CloseWatcher;
  if (!CW) return () => {};
  const watcher = new CW();
  const gone = new MutationObserver(() => {
    if (!el.isConnected) release();
  });
  const release = () => {
    gone.disconnect();
    watcher.destroy();
  };
  watcher.onclose = () => {
    gone.disconnect();
    if (el.isConnected) close();
  };
  gone.observe(document.documentElement, { childList: true, subtree: true });
  return release;
}
