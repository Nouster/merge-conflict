---
mot: "KEYSET"
titre: "Pagination keyset"
niveau: 2
voir_aussi: [NEXT, PREVIOUS]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams
defis:
  - reponse: vrai
    affirmation: "Avec OFFSET, la base doit parcourir les lignes sautées, ce que keyset évite."
    explication: "Keyset repart de la dernière clé vue, sans compter les lignes sautées."
    phrase: "Avec OFFSET, la base doit parcourir les lignes sautées, ce que keyset évite."
  - reponse: faux
    affirmation: "La pagination keyset permet d'aller directement à la page 50 sans lire les précédentes."
    explication: "Keyset n'a pas de numéro de page : il repart d'une clé connue."
    phrase: "Ne pas confondre keyset et offset : offset saute un nombre de lignes, keyset repart d'une clé connue."
---

## Définition

La pagination **keyset** (ou seek) reprend après le dernier élément vu, en filtrant sur sa clé de tri, au lieu de sauter un nombre fixe de lignes. Elle reste stable et rapide sur de grandes tables.

## Analogie

C'est reprendre un livre à la page où l'on s'était arrêté, plutôt que de compter les pages sautées.

## En pratique

```http
GET /articles?after_id=9042&limit=20 HTTP/1.1
Host: api.example.com
```

## Pièges courants

- Ne pas confondre keyset et offset : offset saute un nombre de lignes, keyset repart d'une clé connue.
- Une clé de tri doit être unique et stable, sinon des éléments peuvent être sautés ou dupliqués.

## À retenir

- La pagination keyset reprend après la dernière clé vue.
- Avec OFFSET, la base doit parcourir les lignes sautées, ce que keyset évite.
