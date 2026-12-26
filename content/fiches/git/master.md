---
mot: "MASTER"
titre: "master"
niveau: 1
voir_aussi: ["MAIN", "DEFAUT"]
docs:
  - titre: "Documentation Git – master"
    url: https://git-scm.com/docs/git-init
defis:
  - affirmation: "`master` est une branche spéciale pour Git."
    reponse: faux
    explication: "Git n'a pas de branche spéciale."
    phrase: "Supposer que tous les dépôts ont une branche `master`."
  - affirmation: "Beaucoup de dépôts utilisent `main` à la place."
    reponse: vrai
    explication: "`master` est un nom de branche comme un autre."
    phrase: "`master` est un nom de branche comme un autre."
---

## Définition

**`master`** est le **nom historique** de la branche créée par `git init`, souvent remplacé par `main` aujourd'hui.

## Analogie

Un ancien nom de rue que certains continuent d'utiliser.

## En pratique

```bash
git branch -m master main
git config --global init.defaultBranch main
```

## Pièges courants

- Supposer que tous les dépôts ont une branche `master`.
- Renommer la branche sans mettre à jour le serveur.

## À retenir

- `master` est un nom de branche comme un autre.
- On peut la renommer avec `git branch -m`.
