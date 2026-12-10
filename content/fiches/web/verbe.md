---
mot: VERBE
titre: Pas de verbe dans l'URL
niveau: 2
voir_aussi: [GET, POST, DELETE]
docs:
  - titre: Microsoft – Bonnes pratiques de conception d'API web
    url: https://learn.microsoft.com/fr-fr/azure/architecture/best-practices/api-design
defis:
  - affirmation: "`/creerLivre` est une bonne adresse REST."
    reponse: faux
    explication: "La méthode `POST` dit déjà « créer »."
    phrase: "La méthode HTTP est le verbe, l'URL le nom."
  - affirmation: "`DELETE /livres/42` dit l'action et la cible."
    reponse: vrai
    explication: "La méthode est le verbe, l'URL le nom."
    phrase: "`DELETE /livres/42` dit l'action et la cible."
---

## Définition

Dans une API REST, l'URL nomme la **chose** (un nom), et la **méthode HTTP** dit l'**action** (le verbe) : `POST /livres` crée, `DELETE /livres/42` supprime. Mettre un **verbe** dans l'adresse (`/creerLivre`) fait double emploi.

## Analogie

Sur une porte, on écrit « Cuisine », pas « Entrer dans la cuisine ».

## En pratique

```http
DELETE /livres/42 HTTP/1.1
Host: api.exemple.fr

HTTP/1.1 204 No Content
```

## Pièges courants

- Écrire `/livres/supprimer/42` au lieu de `DELETE /livres/42`.
- Tout faire en `POST` avec un verbe dans l'adresse.

## À retenir

- La méthode HTTP est le verbe, l'URL le nom.
- `DELETE /livres/42` dit l'action et la cible.
