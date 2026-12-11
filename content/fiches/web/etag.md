---
mot: ETAG
titre: ETag
niveau: 3
voir_aussi: [CACHE, CDN, IDEMPOTENT]
docs:
  - titre: MDN – ETag
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/ETag
defis:
  - affirmation: "Une empreinte calculée sur la date à la seconde distingue toujours deux versions."
    reponse: faux
    explication: "Deux modifications dans la même seconde auraient la même empreinte."
    phrase: "Calculer l'empreinte à partir de la date seule : deux modifications dans la même seconde ont la même."
  - affirmation: "Avec If-None-Match, un 304 signifie qu'il n'y a rien à retélécharger."
    reponse: vrai
    explication: "Le client réutilise sa copie."
    phrase: "`If-None-Match` → 304 : rien à retélécharger."
---

## Définition

Un **ETag** est une **empreinte** de la version d'une ressource, renvoyée dans l'en-tête `ETag`. Au prochain appel, le client la renvoie dans `If-None-Match` : si elle n'a pas changé, le serveur répond **304 Not Modified**, sans corps. Avec `If-Match`, il évite aussi d'écraser la modification de quelqu'un d'autre (**412**).

## Analogie

Le numéro d'édition d'un livre : « j'ai la 3e édition. — C'est toujours la dernière, garde-la. »

## En pratique

```http
GET /livres/42 HTTP/1.1
Host: api.exemple.fr
If-None-Match: "33a64df5"

HTTP/1.1 304 Not Modified
ETag: "33a64df5"
```

## Pièges courants

- Calculer l'empreinte à partir de la date seule : deux modifications dans la même seconde ont la même.
- Oublier `If-Match` sur un PUT : deux personnes qui modifient en même temps s'écrasent.

## À retenir

- Une empreinte par version.
- `If-None-Match` → 304 : rien à retélécharger.
- `If-Match` → 412 : quelqu'un a modifié avant toi.
