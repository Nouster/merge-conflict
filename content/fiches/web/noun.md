---
mot: NOUN
titre: "Nom de ressource"
niveau: 2
voir_aussi: [UNIFORM, CRUD]
docs:
  - titre: "MDN – Glossaire : REST"
    url: https://developer.mozilla.org/en-US/docs/Glossary/REST
defis:
  - affirmation: "Une URL /users/42/delete au lieu de DELETE /users/42 duplique l'action HTTP."
    reponse: vrai
    explication: "La méthode HTTP exprime déjà l'action ; le verbe dans l'URL la répète."
    phrase: "Multiplier les noms selon les actions : /users/42/delete au lieu de DELETE /users/42."
  - affirmation: "Mettre un verbe dans l'URL est la pratique REST recommandée."
    reponse: faux
    explication: "En REST, l'URL désigne la ressource et la méthode HTTP exprime l'action."
    phrase: "Mettre un verbe dans l'URL : /getUsers répète ce que la méthode HTTP dit déjà."
---

## Définition

En REST, une URL **désigne une ressource par un nom**, et la méthode HTTP exprime l'action. Une collection se nomme au pluriel, comme `/users`.

## Analogie

Une étiquette sur un classeur : elle dit ce qu'il contient ; l'action, elle, se fait avec la main.

## En pratique

```text
GET /users/42
POST /users
POST /getUsers
```

## Pièges courants

- Mettre un verbe dans l'URL : /getUsers répète ce que la méthode HTTP dit déjà.
- Multiplier les noms selon les actions : /users/42/delete au lieu de DELETE /users/42.

## À retenir

- L'URL donne le nom, la méthode donne l'action.
- Une collection se nomme au pluriel.
