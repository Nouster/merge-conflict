---
mot: NOSTORE
titre: "Cache-Control: no-store"
niveau: 2
voir_aussi: [PRIVATE, PRAGMA]
docs:
  - titre: "MDN – En-tête Cache-Control"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control
defis:
  - affirmation: "« no-store » interdit toute conservation de la réponse, sur disque comme en mémoire."
    reponse: vrai
    explication: "La directive interdit tout stockage de la réponse par les caches."
    phrase: "« no-store » interdit toute conservation de la réponse, sur disque comme en mémoire."
  - affirmation: "« no-cache » interdit au navigateur de conserver la réponse."
    reponse: faux
    explication: "« no-cache » autorise le stockage, il impose seulement une revalidation."
    phrase: "Croire que « no-cache » interdit le stockage : il autorise la copie mais impose de la revalider."
---

## Définition

La directive **`no-store`** de `Cache-Control` interdit à tout cache de conserver la réponse, même un instant. Le navigateur doit la redemander à chaque affichage.

## Analogie

Un photocopieur qui détruit la copie après usage : rien ne reste dans le classeur.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Cache-Control: no-store
```

## Pièges courants

- Croire que « no-cache » interdit le stockage : il autorise la copie mais impose de la revalider.
- Mettre `no-store` sur une page publique sans raison : elle est retéléchargée à chaque visite.

## À retenir

- « no-store » interdit toute conservation de la réponse, sur disque comme en mémoire.
- « no-cache » autorise la copie mais la fait revalider avant chaque usage.
