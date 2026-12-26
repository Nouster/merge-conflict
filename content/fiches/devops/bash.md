---
mot: BASH
titre: "Bash"
niveau: 1
voir_aussi: [VERSION, CANCEL, EVENT]
docs:
  - titre: "Manuel GNU – Bash"
    url: https://www.gnu.org/software/bash/manual/
defis:
  - affirmation: "`set -e` arrête un script dès qu'une commande échoue."
    reponse: vrai
    explication: "C'est aussi un petit langage de script."
    phrase: "Le shell des runners Linux."
  - affirmation: "Sans réglage, un script bash s'arrête à la première erreur."
    reponse: faux
    explication: "Oublier les guillemets casse sur les noms avec des espaces."
    phrase: "Sans `set -e`, un script continue après une commande en échec."
---

## Définition

**Bash** est un shell : il lit des commandes et les exécute. C'est aussi un petit langage de script.

## Analogie

Un assistant qui exécute une liste de consignes dans l'ordre.

## En pratique

```bash
#!/usr/bin/env bash
set -e           # stoppe à la première erreur
echo "build ok"
```

## Pièges courants

- Sans `set -e`, un script continue après une commande en échec.
- Oublier les guillemets casse sur les noms avec des espaces.

## À retenir

- Le shell des runners Linux.
- `set -e` arrête sur erreur.
