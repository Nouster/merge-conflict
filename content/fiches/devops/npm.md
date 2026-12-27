---
mot: NPM
titre: "npm"
niveau: 1
voir_aussi: [LINTER, NOTES, REGISTRY]
docs:
  - titre: "npm Docs – npm"
    url: https://docs.npmjs.com/cli/commands/npm-ci
defis:
  - affirmation: "`npm ci` installe exactement le lockfile."
    reponse: vrai
    explication: "Il est livré avec Node."
    phrase: "Dépendances et scripts."
  - affirmation: "`npm install` ne modifie jamais le lockfile."
    reponse: faux
    explication: "Ignorer le lockfile donne des builds différents."
    phrase: "`npm install` peut modifier le lockfile : en CI on utilise `npm ci`."
---

## Définition

**npm** installe les dépendances JavaScript et lance les scripts du projet. Il est livré avec Node.

## Analogie

Le magasinier qui apporte les pièces listées.

## En pratique

```bash
npm ci          # exactement le lockfile
npm run build
```

## Pièges courants

- `npm install` peut modifier le lockfile : en CI on utilise `npm ci`.
- Ignorer le lockfile donne des builds différents.

## À retenir

- Dépendances et scripts.
- `npm ci` en CI.
