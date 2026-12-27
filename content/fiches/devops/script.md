---
mot: SCRIPT
titre: "Script"
niveau: 1
voir_aussi: [INPUT, PASS, SHELL]
docs:
  - titre: "Manuel GNU – Script"
    url: https://www.gnu.org/software/bash/manual/
defis:
  - affirmation: "Un script versionné rend une procédure répétable."
    reponse: vrai
    explication: "Il rend une procédure répétable."
    phrase: "Commandes dans un fichier."
  - affirmation: "Un script qui a marché une fois est fiable."
    reponse: faux
    explication: "Un chemin propre à sa machine le casse ailleurs."
    phrase: "Un script n'est pas sûr parce qu'il marche une fois : il faut gérer les erreurs."
---

## Définition

Un **script** est une suite de commandes dans un fichier. Il rend une procédure répétable.

## Analogie

La partition d'un automate.

## En pratique

```bash
#!/usr/bin/env bash
set -euo pipefail
npm ci
npm test
```

## Pièges courants

- Un script n'est pas sûr parce qu'il marche une fois : il faut gérer les erreurs.
- Un chemin propre à sa machine le casse ailleurs.

## À retenir

- Commandes dans un fichier.
- Versionné avec le code.
