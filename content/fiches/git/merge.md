---
mot: MERGE
titre: Merge
niveau: 2
voir_aussi: [CONFLIT, REBASE, BRANCHE, PULLREQUEST]
docs:
  - titre: Documentation Git – git merge
    url: https://git-scm.com/docs/git-merge
defis:
  - affirmation: "Une fusion crée toujours un commit de fusion."
    reponse: faux
    explication: "Elle peut aussi se faire en fast-forward."
    phrase: "Fast-forward ou commit de fusion."
  - affirmation: "Des `git pull` répétés peuvent multiplier les commits de fusion inutiles."
    reponse: vrai
    explication: "L'historique devient bruyant."
    phrase: "Multiplier les commits de fusion inutiles avec des `git pull` répétés."
pas_a_pas:
  commits:
    - { id: a1, msg: init }
    - { id: b2, msg: panier }
    - { id: c3, msg: TTC, voie: 1, parents: [b2] }
    - { id: d4, msg: promo, parents: [b2] }
    - { id: e5, msg: Merge, type: fusion, parents: [d4, c3] }
  modes:
    - etapes:
        - legende: "Depuis b2, main et feat/ttc ont chacune avancé : elles ont divergé."
          caches: [e5]
          refs: [main@d4, feat/ttc@c3]
        - legende: "git switch main puis git merge feat/ttc : Git crée e5, un commit de fusion à deux parents."
          refs: [main@e5, feat/ttc@c3]
        - legende: "git branch -d feat/ttc : l'étiquette part, mais ses commits restent dans l'historique de main."
          refs: [main@e5]
---

## Définition

**`git merge`** réunit l'historique d'une autre branche dans la branche courante. Si la branche courante n'a pas bougé, Git avance simplement son pointeur (**fast-forward**). Sinon, il crée un **commit de fusion** à deux parents. Les conflits éventuels sont à résoudre avant de terminer.

## Analogie

Deux ruisseaux qui se rejoignent en une rivière : l'eau des deux continue ensemble, et on sait d'où vient chacune.

## En pratique

```bash
git switch main
git merge feat/panier             # fast-forward si possible
git merge --no-ff feat/panier     # toujours un commit de fusion
git log --oneline --graph -5
```

## Pièges courants

- Fusionner sans avoir récupéré la dernière version de `main`.
- Fusionner une branche dont les tests ne passent pas.
- Multiplier les commits de fusion inutiles avec des `git pull` répétés.

## À retenir

- Réunit deux historiques.
- Fast-forward ou commit de fusion.
- Résoudre les conflits, puis terminer.
