---
mot: "REWRITE"
titre: "Réécriture"
niveau: 3
voir_aussi: [REBASE, REVERT]
docs:
  - titre: "Documentation Git – Réécriture"
    url: https://git-scm.com/docs/githooks
defis:
  - affirmation: "Une réécriture garde les mêmes identifiants."
    reponse: faux
    explication: "Elle les change."
    phrase: "Réécrire une branche que d'autres utilisent."
  - affirmation: "`--force-with-lease` limite le risque."
    reponse: vrai
    explication: "Les identifiants changent."
    phrase: "Les identifiants changent."
---

## Définition

**Réécrire** l'historique **remplace des commits** par de nouveaux.

## Analogie

Publier une édition corrigée, pas un erratum.

## En pratique

```bash
git commit --amend
git rebase -i HEAD~3
```

## Pièges courants

- Réécrire une branche que d'autres utilisent.
- Pousser avec `--force` sans filet.

## À retenir

- Les identifiants changent.
- Le hook `post-rewrite` en est averti.
