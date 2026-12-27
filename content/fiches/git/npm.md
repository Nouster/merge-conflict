---
mot: "NPM"
titre: "npm"
niveau: 2
voir_aussi: [MAKE, BREW]
docs:
  - titre: "Documentation référence – npm"
    url: https://docs.npmjs.com/cli/commands/npm-ci
defis:
  - affirmation: "`npm ci` met à jour les versions du verrou."
    reponse: faux
    explication: "Il les respecte."
    phrase: "Ne pas versionner le fichier de verrouillage."
  - affirmation: "Les scripts se lancent avec `npm run`."
    reponse: vrai
    explication: "`npm ci` suit le verrou."
    phrase: "`npm ci` suit le verrou."
---

## Définition

**`npm`** est le **gestionnaire de paquets** de Node.js.

## Analogie

Le magasin de pièces d'un projet JavaScript.

## En pratique

```bash
npm ci
npm test
```

## Pièges courants

- Ne pas versionner le fichier de verrouillage.
- Versionner `node_modules`.

## À retenir

- `npm ci` suit le verrou.
- `node_modules` reste hors de Git.
