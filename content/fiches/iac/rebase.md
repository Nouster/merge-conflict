---
mot: REBASE
titre: "Git rebase"
niveau: 3
voir_aussi: [VERSIONNER, GITOPS]
docs:
  - titre: "Git – git rebase"
    url: https://git-scm.com/docs/git-rebase
defis:
  - affirmation: "Un rebase conserve les identifiants des commits rejoués."
    reponse: faux
    explication: "Il crée de nouveaux commits."
    phrase: "Rebaser une branche partagée : les autres se retrouvent avec des doublons."
  - affirmation: "Après un rebase d'une branche déjà poussée, il faut forcer le push."
    reponse: vrai
    explication: "L'historique a été réécrit ; `--force-with-lease` est plus prudent."
    phrase: "Réécriture, donc push forcé."
---

## Définition

**Rebase** **rejoue tes commits sur une base à jour**. L'historique reste linéaire, sans commit de fusion.

## Analogie

Recopier tes notes à la suite de la dernière version du cahier commun.

## En pratique

```bash
git fetch origin
git rebase origin/main # rejoue mes commits par-dessus
git push --force-with-lease
```

## Pièges courants

- Rebaser une branche partagée : les autres se retrouvent avec des doublons.
- Paniquer au conflit : `git rebase --abort` revient en arrière.

## À retenir

- Réécriture, donc push forcé.
- Réécrit l'historique.
