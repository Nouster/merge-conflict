---
mot: "NODE"
titre: "Node.js"
niveau: 1
voir_aussi: ["IMAGE", "RUNNER"]
docs:
  - titre: "Documentation GitHub – Node.js"
    url: https://docs.github.com/en/actions/get-started/understand-github-actions
defis:
  - affirmation: "`node_modules` doit être versionné."
    reponse: faux
    explication: "Il va dans `.gitignore`."
    phrase: "Ne pas fixer la version en CI."
  - affirmation: "Un fichier `.nvmrc` fixe la version."
    reponse: vrai
    explication: "Node exécute du JavaScript."
    phrase: "Node exécute du JavaScript."
---

## Définition

**Node.js** **exécute du JavaScript** hors du navigateur ; beaucoup de workflows l'installent.

## Analogie

Un moteur qu'on pose sur la machine avant de travailler.

## En pratique

```bash
node --version
npm ci
```

## Pièges courants

- Ne pas fixer la version en CI.
- Versionner le dossier `node_modules`.

## À retenir

- Node exécute du JavaScript.
- La CI l'installe avec `setup-node`.
