---
mot: STATUS
titre: git status
niveau: 1
voir_aussi: [ADD, DIFF, DEPOT, STASH]
docs:
  - titre: Documentation Git – git status
    url: https://git-scm.com/docs/git-status
---

## Définition

**`git status`** montre l'état du dépôt : la branche courante, son avance ou son retard sur le distant, les fichiers **indexés**, **modifiés** mais pas indexés, et **non suivis**. C'est le réflexe à avoir avant chaque `add` et chaque `commit`.

## Analogie

Regarder le tableau de bord avant de démarrer : niveau d'essence, voyants, ceinture. Un coup d'œil évite bien des surprises.

## En pratique

```bash
git status
# On branch feat/panier-ttc
# Changes to be committed:     ← indexé
#   modified: src/Panier.java
# Changes not staged:          ← modifié, pas indexé
#   modified: README.md
# Untracked files:             ← jamais suivi
#   notes.txt
git status -s                  # version courte
```

## Pièges courants

- Commiter sans vérifier : des fichiers oubliés ou en trop.
- Ignorer « Your branch is behind » : on travaille sur une base périmée.
- Laisser des fichiers non suivis s'accumuler au lieu de compléter le `.gitignore`.

## À retenir

- Indexé, modifié, non suivi.
- Avance ou retard sur le distant.
- Avant chaque `add` et chaque `commit`.
