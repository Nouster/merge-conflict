---
mot: PREFIX
titre: "Préfixe de variable"
niveau: 2
voir_aussi: [ADMIN, PROPERTIES, EPHEMERAL]
docs:
  - titre: "vite.dev – Préfixe de variable"
    url: https://vite.dev/guide/build
defis:
  - affirmation: "Un préfixe évite les collisions de noms."
    reponse: vrai
    explication: "Un **préfixe** commun range les variables d'un même composant et évite les collisions."
    phrase: "Regroupe les noms."
  - affirmation: "Un préfixe rend une variable secrète."
    reponse: faux
    explication: "Deux outils qui lisent le même nom se perturbent."
    phrase: "Un préfixe ne rend pas une variable secrète."
---

## Définition

Un **préfixe** commun range les variables d'un même composant et évite les collisions.

## Analogie

Le nom de famille.

## En pratique

```bash
APP_DB_HOST=db APP_DB_PORT=5432 ./run.sh
```

## Pièges courants

- Un préfixe ne rend pas une variable secrète.
- Deux outils qui lisent le même nom se perturbent.

## À retenir

- Regroupe les noms.
- Certains exposent au navigateur.
