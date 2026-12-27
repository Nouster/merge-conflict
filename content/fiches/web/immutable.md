---
mot: IMMUTABLE
titre: "Directive immutable de Cache-Control"
niveau: 2
voir_aussi: [ETAG, PUBLIC]
docs:
  - titre: "MDN – En-tête Cache-Control"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control
defis:
  - affirmation: "« immutable » dit au cache de ne plus revérifier une ressource encore fraîche."
    reponse: vrai
    explication: "« immutable » porte sur la revérification, pas sur le stockage."
    phrase: "« immutable » dit au cache de ne plus revérifier une ressource encore fraîche."
  - affirmation: "« immutable » interdit au navigateur de stocker la ressource."
    reponse: faux
    explication: "« immutable » concerne la revérification : la ressource reste stockée."
    phrase: "Confondre `immutable` avec `no-store` : la ressource est gardée en cache, elle n'est pas interdite de cache."
---

## Définition

La directive **`immutable`** indique que la ressource ne changera pas pendant sa durée de fraîcheur : le navigateur ne la revérifie pas pendant cette durée. Elle s'utilise avec une URL versionnée.

## Analogie

Une édition imprimée : le contenu ne bouge plus, seule une nouvelle édition, donc une nouvelle URL, apporte des changements.

## En pratique

```http
HTTP/1.1 200 OK
Content-Type: text/css
Cache-Control: max-age=31536000, immutable
```

## Pièges courants

- Appliquer `immutable` à une URL dont le contenu change : les navigateurs gardent l'ancienne version.
- Confondre `immutable` avec `no-store` : la ressource est gardée en cache, elle n'est pas interdite de cache.

## À retenir

- « immutable » dit au cache de ne plus revérifier une ressource encore fraîche.
- Il s'utilise avec une URL versionnée, dont le nom change avec le contenu.
