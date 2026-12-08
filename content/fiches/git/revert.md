---
mot: REVERT
titre: git revert
niveau: 3
voir_aussi: [RESET, BISECT, CHERRYPICK]
docs:
  - titre: Documentation Git – git revert
    url: https://git-scm.com/docs/git-revert
defis:
  - affirmation: "`git revert` préserve l'historique."
    reponse: vrai
    explication: "Il ajoute un commit inverse."
    phrase: "Historique préservé."
  - affirmation: "Pour refusionner une branche dont on a annulé le merge, il suffit de la refusionner."
    reponse: faux
    explication: "Il faut d'abord « revert le revert »."
    phrase: "Oublier qu'annuler un merge puis le refusionner demande de « revert le revert »."
---

## Définition

**`git revert`** annule un commit en créant un **nouveau commit** qui fait exactement l'inverse. L'historique n'est pas réécrit : c'est la bonne façon d'annuler un changement **déjà partagé**, par exemple en production.

## Analogie

Un avoir sur une facture : on ne déchire pas la facture d'origine, on émet un nouveau document qui l'annule, et la comptabilité garde la trace des deux.

## En pratique

```bash
git log --oneline -3
# c3d4e5f feat(paiement): nouveau prestataire   ← à annuler
git revert c3d4e5f            # crée « Revert "feat(paiement)…" »
git push
git revert -m 1 9f8e7d6     # annuler une fusion entière (commit de merge)
```

## Pièges courants

- Utiliser `reset` sur `main` au lieu de `revert` : les autres ne peuvent plus pousser.
- Oublier qu'annuler un merge puis le refusionner demande de « revert le revert ».
- Laisser un message par défaut sans expliquer pourquoi on annule.

## À retenir

- Annule par un commit inverse.
- Historique préservé.
- Pour tout ce qui est déjà partagé.
