---
mot: REBASE
titre: Rebase
niveau: 2
voir_aussi: [MERGE, SQUASH, PULL, CONFLIT]
docs:
  - titre: Documentation Git – git rebase
    url: https://git-scm.com/docs/git-rebase
defis:
  - affirmation: "`git rebase --abort` ramène à l'état d'avant le rebase."
    reponse: vrai
    explication: "Utile en cas de conflit."
    phrase: "Paniquer pendant un conflit : `git rebase --abort` ramène à l'état de départ."
  - affirmation: "On peut rebaser une branche partagée sans gêner les collègues."
    reponse: faux
    explication: "Leur historique devient incompatible."
    phrase: "Rebaser une branche partagée : les collègues se retrouvent avec un historique incompatible."
---

## Définition

**`git rebase`** rejoue ses commits **par-dessus** une autre branche, comme s'ils avaient été écrits après. L'historique devient linéaire, sans commit de fusion. Les commits rejoués sont **nouveaux** (identifiants différents) : on ne rebase jamais des commits déjà partagés.

## Analogie

Recopier ses notes au propre à la fin d'un cahier mis à jour par les autres : le contenu est le même, mais il suit maintenant la dernière page.

## En pratique

```bash
git switch feat/panier-ttc
git fetch origin
git rebase origin/main           # rejouer mes commits au-dessus de main
# en cas de conflit : corriger, puis
git add src/Panier.java && git rebase --continue
git rebase --abort               # ou tout annuler
```

## Pièges courants

- Rebaser une branche partagée : les collègues se retrouvent avec un historique incompatible.
- Paniquer pendant un conflit : `git rebase --abort` ramène à l'état de départ.
- Oublier qu'il faut ensuite `git push --force-with-lease` sur sa propre branche.

## À retenir

- Rejoue les commits sur une nouvelle base.
- Historique linéaire, commits recréés.
- Jamais sur des commits partagés.
