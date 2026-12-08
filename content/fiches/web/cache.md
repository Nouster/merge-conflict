---
mot: CACHE
titre: Cache HTTP
niveau: 3
voir_aussi: [ETAG, CDN, REVERSEPROXY]
docs:
  - titre: MDN – Mise en cache HTTP
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/Caching
  - titre: MDN – Cache-Control
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Cache-Control
defis:
  - affirmation: "Cache-Control: no-cache interdit de garder la réponse."
    reponse: faux
    explication: "Il oblige à la revalider avant usage ; c'est no-store qui interdit."
    phrase: "Croire que `no-cache` interdit le cache : il oblige seulement à revalider ; c'est `no-store` qui interdit."
  - affirmation: "Une réponse propre à un utilisateur doit être marquée private."
    reponse: vrai
    explication: "Sinon un cache partagé peut la servir à quelqu'un d'autre."
    phrase: "`private` pour les réponses d'un seul utilisateur."
---

## Définition

Le **cache HTTP** garde une copie des réponses, dans le navigateur ou sur un serveur intermédiaire, pour ne pas redemander ce qu'on a déjà. L'en-tête `Cache-Control` dit **qui** peut garder la réponse et **combien de temps** : `max-age=3600`, `private`, `no-cache` (revalider avant usage), `no-store` (ne rien garder).

## Analogie

Le frigo : tu gardes les courses jusqu'à leur date limite au lieu de retourner au magasin à chaque repas.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: public, max-age=3600
ETag: "v7"

{"categories": ["Roman", "Poésie", "Théâtre"]}
```

## Pièges courants

- Croire que `no-cache` interdit le cache : il oblige seulement à revalider ; c'est `no-store` qui interdit.
- Mettre `public` sur une réponse propre à un utilisateur : un cache partagé peut la servir à quelqu'un d'autre.
- Changer un fichier sans changer son nom ni son ETag : les visiteurs gardent l'ancien.

## À retenir

- `Cache-Control` décide qui garde la réponse, et combien de temps.
- `no-store` : rien ; `no-cache` : revalider.
- `private` pour les réponses d'un seul utilisateur.
