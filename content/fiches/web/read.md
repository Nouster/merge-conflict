---
mot: READ
titre: "Lecture (R de CRUD)"
niveau: 2
voir_aussi: [UPSERT, CRUD]
docs:
  - titre: "MDN – Glossaire : CRUD"
    url: https://developer.mozilla.org/en-US/docs/Glossary/CRUD
defis:
  - affirmation: "GET doit rester sans effet de bord sur la ressource."
    reponse: vrai
    explication: "Lire ne doit rien modifier, c'est ce qui rend GET sûre."
    phrase: "Croire qu'une lecture peut modifier la ressource : GET doit rester sans effet de bord."
  - affirmation: "Lire une ressource et la supprimer sont une même opération CRUD."
    reponse: faux
    explication: "La lecture (R) et la suppression (D) sont deux opérations distinctes."
    phrase: "Confondre lecture et suppression : le D de CRUD est une autre opération."
---

## Définition

**Read** (lecture) est le **R** de CRUD : consulter une donnée sans la modifier. En HTTP, cette opération correspond à la méthode GET.

## Analogie

Consulter un registre sans écrire dedans : on lit la page, elle reste identique.

## En pratique

```http
GET /users/42 HTTP/1.1
Host: api.exemple.fr
Accept: application/json
```

## Pièges courants

- Croire qu'une lecture peut modifier la ressource : GET doit rester sans effet de bord.
- Confondre lecture et suppression : le D de CRUD est une autre opération.

## À retenir

- Lire = consulter, sans modifier.
- En HTTP, la lecture passe par GET.
