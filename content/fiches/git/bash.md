---
mot: "BASH"
titre: "Git Bash"
niveau: 1
voir_aussi: ["CLI", "TERMINAL"]
docs:
  - titre: "Documentation Git – Git Bash"
    url: https://git-scm.com/docs/gitcli
defis:
  - affirmation: "Git Bash n'existe que sous Linux."
    reponse: faux
    explication: "Il est livré avec Git pour Windows."
    phrase: "Croire que Git Bash est nécessaire pour utiliser Git sous Windows."
  - affirmation: "On peut y utiliser `ls` sous Windows."
    reponse: vrai
    explication: "Git Bash apporte un shell de style Unix sous Windows."
    phrase: "Git Bash apporte un shell de style Unix sous Windows."
---

## Définition

**Git Bash** est un **interpréteur de commandes** installé avec Git pour Windows : on y tape les mêmes commandes que sous Linux.

## Analogie

Un adaptateur de prise qui permet de brancher les mêmes appareils partout.

## En pratique

```bash
git --version
ls -a
pwd
```

## Pièges courants

- Croire que Git Bash est nécessaire pour utiliser Git sous Windows.
- Coller des chemins Windows avec des antislashs, mal interprétés par le shell.

## À retenir

- Git Bash apporte un shell de style Unix sous Windows.
- Les commandes `git` y sont les mêmes qu'ailleurs.
