---
mot: REVERT
titre: git revert
niveau: 1
voir_aussi: [RESET, CHERRYPICK, BACKPORT]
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
pas_a_pas:
  commits:
    - { id: a1, msg: init }
    - { id: b2, msg: panier }
    - { id: c3, msg: paiement, type: bug }
    - { id: d4, msg: Revert c3, type: inverse }
  modes:
    - nom: revert
      etapes:
        - legende: "c3 a cassé le paiement, et il est déjà poussé."
          caches: [d4]
          refs: [main@c3, origin/main@c3]
        - legende: "git revert c3 : un nouveau commit d4 fait l'inverse de c3. Rien n'est effacé."
          refs: [origin/main@c3, main@d4]
        - legende: "git push : tout le monde reçoit d4, et personne ne perd c3."
          refs: [main@d4, origin/main@d4]
    - nom: reset --hard
      etapes:
        - legende: "c3 a cassé le paiement, et il est déjà poussé."
          caches: [d4]
          refs: [main@c3, origin/main@c3]
        - legende: "git reset --hard b2 : main recule et c3 sort de ta branche, mais origin l'a toujours."
          caches: [d4]
          fantomes: [c3]
          refs: [main@b2, origin/main@c3]
        - legende: "git push : refusé. Il faudrait forcer et réécrire l'historique des autres."
          caches: [d4]
          fantomes: [c3]
          refs: [main@b2, "!push refusé@b2", origin/main@c3]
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
