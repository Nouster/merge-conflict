---
mot: WORKTREE
titre: Worktree
niveau: 3
voir_aussi: [BRANCHE, STASH, SWITCH]
docs:
  - titre: Documentation Git – git worktree
    url: https://git-scm.com/docs/git-worktree
defis:
  - affirmation: "Une même branche ne peut pas être ouverte dans deux worktrees."
    reponse: vrai
    explication: "Git refuse."
    phrase: "Ouvrir la même branche dans deux dossiers : Git refuse, une branche n'a qu'un worktree."
  - affirmation: "Supprimer le dossier d'un worktree à la main suffit à le fermer."
    reponse: faux
    explication: "La référence reste : `git worktree prune` ou `remove`."
    phrase: "Supprimer le dossier à la main : la référence reste, il faut `git worktree prune`."
---

## Définition

**`git worktree`** ouvre une **autre branche dans un autre dossier**, avec le même dépôt. On corrige une urgence sur `main` sans toucher au travail en cours, sans `stash` ni second clone.

## Analogie

Deux établis dans le même atelier, avec la même caisse à outils : on passe de l'un à l'autre sans ranger.

## En pratique

```bash
git worktree add ../urgence main   # main ouverte dans ../urgence
cd ../urgence && git commit -am "fix: paiement"
git worktree list
git worktree remove ../urgence
```

## Pièges courants

- Ouvrir la même branche dans deux dossiers : Git refuse, une branche n'a qu'un worktree.
- Supprimer le dossier à la main : la référence reste, il faut `git worktree prune`.

## À retenir

- Une branche par dossier, un seul dépôt.
- Plus besoin de stash pour une urgence.
- `remove` pour le fermer proprement.
