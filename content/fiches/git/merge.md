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
