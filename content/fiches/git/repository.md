---
mot: REPOSITORY
titre: Dépôt
niveau: 1
voir_aussi: [CLONE, REMOTE, COMMIT, STATUS]
docs:
  - titre: Documentation Git – git init
    url: https://git-scm.com/docs/git-init
  - titre: Pro Git (en français)
    url: https://git-scm.com/book/fr/v2
defis:
  - affirmation: "Supprimer le dossier `.git` efface tout l'historique local."
    reponse: vrai
    explication: "Le dépôt, c'est lui."
    phrase: "Supprimer le dossier `.git` : tout l'historique local disparaît."
  - affirmation: "Un clone ne contient que la dernière version des fichiers."
    reponse: faux
    explication: "Chaque clone est un dépôt complet."
    phrase: "Chaque clone est un dépôt complet."
---

## Définition

Un **dépôt** (*repository*) est un dossier suivi par Git. Il contient les fichiers de travail et un dossier caché **`.git`** qui stocke tout l'historique : commits, branches, configuration. Chaque copie d'un dépôt est complète : Git est **distribué**.

## Analogie

Les archives d'une mairie : les documents du jour sont sur le bureau, et toutes les versions passées sont rangées au sous-sol, accessibles à tout moment.

## En pratique

```bash
mkdir mon-projet && cd mon-projet
git init                  # crée le dossier .git
ls -a                     # . .. .git
git status                # On branch main, No commits yet
```

## Pièges courants

- Lancer `git init` dans son dossier personnel : tout devient suivi par erreur.
- Supprimer le dossier `.git` : tout l'historique local disparaît.
- Créer un dépôt dans un dossier synchronisé (Dropbox, OneDrive) : risques de corruption.

## À retenir

- Dépôt = fichiers + dossier `.git`.
- Chaque clone est un dépôt complet.
- `git init` pour commencer.
