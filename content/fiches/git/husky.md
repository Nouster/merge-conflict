---
mot: "HUSKY"
titre: "Husky"
niveau: 2
voir_aussi: [COMMITLINT, LINTER]
docs:
  - titre: "Documentation référence – Husky"
    url: https://typicode.github.io/husky/
defis:
  - affirmation: "Un hook local ne peut pas être contourné."
    reponse: faux
    explication: "Il peut l'être."
    phrase: "Mettre des vérifications très lentes avant chaque commit."
  - affirmation: "La CI doit revérifier."
    reponse: vrai
    explication: "Les hooks sont partagés dans le dépôt."
    phrase: "Les hooks sont partagés dans le dépôt."
---

## Définition

**Husky** installe des **hooks Git versionnés** dans un projet JavaScript.

## Analogie

Un chien de garde placé avant le commit.

## En pratique

```bash
npx husky init
cat .husky/pre-commit
```

## Pièges courants

- Mettre des vérifications très lentes avant chaque commit.
- Croire qu'un hook local remplace la CI.

## À retenir

- Les hooks sont partagés dans le dépôt.
- `--no-verify` peut les sauter.
