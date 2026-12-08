---
mot: CLONE
titre: Cloner
niveau: 1
voir_aussi: [DEPOT, REMOTE, ORIGIN, PULL]
docs:
  - titre: Documentation Git – git clone
    url: https://git-scm.com/docs/git-clone
defis:
  - affirmation: "Pour mettre à jour un projet, on le clone à nouveau."
    reponse: faux
    explication: "On fait `git pull` ; le clone, c'est une fois par machine."
    phrase: "Cloner à nouveau pour se mettre à jour au lieu de faire `git pull`."
  - affirmation: "Après un clone, le dépôt distant s'appelle `origin`."
    reponse: vrai
    explication: "C'est le nom par défaut."
    phrase: "Le distant s'appelle `origin`."
---

## Définition

**Cloner** copie un dépôt distant sur sa machine, **avec tout son historique**. Git configure automatiquement le dépôt distant sous le nom `origin` et crée la branche principale locale. On ne clone qu'une fois ; ensuite on se met à jour avec `fetch` ou `pull`.

## Analogie

Photocopier tout un classeur, y compris les anciennes versions de chaque page : on peut travailler chez soi, sans connexion, avec tout l'historique.

## En pratique

```bash
git clone https://github.com/Nouster/merge-conflict.git
cd merge-conflict
git remote -v              # origin  https://github.com/Nouster/merge-conflict.git
git clone --depth 1 https://github.com/Nouster/merge-conflict.git copie-legere
```

## Pièges courants

- Cloner à nouveau pour se mettre à jour au lieu de faire `git pull`.
- Cloner un dépôt dans un autre dépôt sans le vouloir.
- Oublier `git submodule update --init` pour un dépôt avec sous-modules.

## À retenir

- Copie complète, historique compris.
- Le distant s'appelle `origin`.
- Une seule fois par projet et par machine.
