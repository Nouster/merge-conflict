---
mot: BASH
titre: Bash
niveau: 3
voir_aussi: [SHELL, SCRIPT, USERDATA]
docs:
  - titre: Manuel de référence de Bash (GNU)
    url: https://www.gnu.org/software/bash/manual/bash.html
defis:
  - affirmation: "Un script Bash s'arrête tout seul à la première commande en échec."
    reponse: faux
    explication: "Sans `set -e`, il passe à la commande suivante."
    phrase: "Croire que le script s'arrête à la première erreur : il faut `set -e`."
  - affirmation: "La ligne `#!/bin/bash` indique quel interpréteur lance le script."
    reponse: vrai
    explication: "C'est le « shebang », lu au lancement du fichier."
    phrase: "La première ligne `#!` choisit l'interpréteur."
---

## Définition

**Bash** est un **interpréteur de commandes** courant sous Linux. On s'en sert au clavier ou dans des scripts, par exemple pour préparer une machine à son premier démarrage.

## Analogie

Une liste de courses lue à voix haute : chaque ligne est exécutée dans l'ordre.

## En pratique

```bash
#!/bin/bash
set -euo pipefail  # stoppe à la première erreur
apt-get update
apt-get install -y nginx
```

## Pièges courants

- Croire que le script s'arrête à la première erreur : il faut `set -e`.
- Relancer un script non prévu pour ça : il peut tout refaire ou échouer.

## À retenir

- La première ligne `#!` choisit l'interpréteur.
- Pour configurer durablement, préférer un outil idempotent.
