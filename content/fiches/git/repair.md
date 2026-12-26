---
mot: "REPAIR"
titre: "git worktree repair"
niveau: 3
voir_aussi: [WORKTREE, GITDIR]
docs:
  - titre: "Documentation Git – git worktree repair"
    url: https://git-scm.com/docs/git-worktree
defis:
  - affirmation: "Déplacer le dossier à la main met les liens à jour."
    reponse: faux
    explication: "Il faut réparer."
    phrase: "Déplacer un worktree avec `mv` sans réparer."
  - affirmation: "`prune` oublie les worktrees disparus."
    reponse: vrai
    explication: "Il corrige les chemins."
    phrase: "Il corrige les chemins."
---

## Définition

**`git worktree repair`** **recolle les liens** entre un dépôt et ses worktrees.

## Analogie

Refaire le raccord après un déménagement.

## En pratique

```bash
git worktree repair ../fix
```

## Pièges courants

- Déplacer un worktree avec `mv` sans réparer.
- Supprimer un dossier sans `prune`.

## À retenir

- Il corrige les chemins.
- `worktree move` évite le problème.
