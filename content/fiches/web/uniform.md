---
mot: UNIFORM
titre: "Interface uniforme"
niveau: 2
voir_aussi: [NOUN, CONTRACT]
docs:
  - titre: "MDN – Glossaire : REST"
    url: https://developer.mozilla.org/en-US/docs/Glossary/REST
defis:
  - affirmation: "Inventer une convention propre à chaque ressource va à l'encontre de l'interface uniforme."
    reponse: vrai
    explication: "L'interface uniforme demande les mêmes conventions pour toutes les ressources."
    phrase: "Inventer une convention propre à chaque ressource au lieu de réutiliser les verbes HTTP."
  - affirmation: "L'interface uniforme impose le XML comme seul format de réponse."
    reponse: faux
    explication: "REST n'impose aucun format particulier ; le JSON est très courant."
    phrase: "Croire qu'uniforme veut dire un seul format : REST n'impose aucun format particulier."
---

## Définition

L'**interface uniforme** est une contrainte de REST : toutes les ressources sont manipulées avec les mêmes conventions (méthodes HTTP, URL, représentations). Des clients génériques peuvent ainsi travailler avec n'importe quelle API.

## Analogie

Des prises électriques normalisées : un même appareil se branche partout sans adaptateur.

## En pratique

```text
GET /articles/7
GET /commentaires/7
PUT /articles/7
```

## Pièges courants

- Croire qu'uniforme veut dire un seul format : REST n'impose aucun format particulier.
- Inventer une convention propre à chaque ressource au lieu de réutiliser les verbes HTTP.

## À retenir

- Toutes les ressources partagent les mêmes conventions.
- Les verbes HTTP suffisent à décrire les actions.
