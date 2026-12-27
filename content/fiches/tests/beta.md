---
mot: BETA
titre: "Version beta"
niveau: 3
voir_aussi: [ALPHA, RELEASE, FEEDBACK, STABLE]
docs:
  - titre: "npm – dist-tag"
    url: https://docs.npmjs.com/cli/v10/commands/npm-dist-tag
defis:
  - affirmation: "Une beta vise à recueillir des retours en conditions réelles."
    reponse: vrai
    explication: "Les volontaires l'utilisent pour de vrai."
    phrase: "Le but est de recueillir des retours en conditions réelles."
  - affirmation: "La beta vient avant l'alpha."
    reponse: faux
    explication: "L'ordre est alpha, beta, puis stable."
    phrase: "L'alpha précède la beta, qui précède la version stable."
---

## Définition

Une **beta** est une **préversion complète mais pas encore jugée stable**, confiée à des utilisateurs volontaires. Leurs retours révèlent les défauts que les tests internes n'ont pas vus.

## Analogie

La répétition générale devant quelques invités avant la première.

## En pratique

```bash
npm version 1.4.0-beta.0
# ne remplace pas la version installée par défaut
npm publish --tag beta
npm install mon-paquet@beta
```

## Pièges courants

- Publier une préversion sous le tag `latest`.
- Compter sur les testeurs pour remplacer les tests automatisés.

## À retenir

- L'alpha précède la beta, qui précède la version stable.
- Le but est de recueillir des retours en conditions réelles.
