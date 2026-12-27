---
mot: SCRIPT
titre: "Script"
niveau: 1
voir_aussi: [RUN, CLI, AUTOMATE]
docs:
  - titre: "MDN – Gestion de paquets"
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_tools/Package_management
defis:
  - affirmation: "`npm test` lance le script `test`."
    reponse: vrai
    explication: "C'est un raccourci de npm."
    phrase: "`npm test` lance le script `test`."
  - affirmation: "Un script personnalisé se lance avec `npm test:e2e`, sans `run`."
    reponse: faux
    explication: "Il faut `npm run test:e2e`."
    phrase: "Oublier `run` pour un nom personnalisé : `npm run test:e2e`."
---

## Définition

Un **script** est une **suite de commandes enregistrée** qu'on relance d'un seul mot. Dans un projet JavaScript, on les nomme dans `package.json`.

## Analogie

Un raccourci de téléphone : une touche compose le long numéro à votre place.

## En pratique

```json
{
  "scripts": {
    "test": "jest",
    "test:e2e": "playwright test"
  }
}
```

## Pièges courants

- Taper une longue commande de mémoire au lieu de la partager dans le projet.
- Oublier `run` pour un nom personnalisé : `npm run test:e2e`.

## À retenir

- Un script rend la commande reproductible.
- `npm test` lance le script `test`.
