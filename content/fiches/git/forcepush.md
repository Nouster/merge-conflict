---
mot: FORCEPUSH
titre: Push forcé
niveau: 2
voir_aussi: [LEASE, PUSH, DIVERGENCE, REBASE]
docs:
  - titre: Documentation Git – git push
    url: https://git-scm.com/docs/git-push
defis:
  - affirmation: "Un push forcé ajoute seulement des commits au serveur."
    reponse: faux
    explication: "Il remplace l'historique du serveur par le tien : des commits peuvent disparaître."
    phrase: "Forcer sur `main` : les commits des collègues peuvent disparaître sans bruit."
  - affirmation: "Après un rebase d'une branche déjà poussée, il faut forcer le push."
    reponse: vrai
    explication: "Les commits ont changé de hash : le serveur les refuserait sinon."
    phrase: "`--force-with-lease` d'abord."
---

## Définition

Un **push forcé** (`git push --force`) **écrase l'historique du serveur avec le tien**, même s'il est différent. Il est parfois nécessaire après un rebase, mais **dangereux sur une branche partagée**.

## Analogie

Remplacer l'original d'un document partagé : si un collègue avait modifié l'original, son travail disparaît.

## En pratique

```bash
git rebase main
git push --force-with-lease origin idee   # plus sûr que --force
```

## Pièges courants

- Forcer sur `main` : les commits des collègues peuvent disparaître sans bruit.
- Utiliser `--force` plutôt que `--force-with-lease`.

## À retenir

- À éviter sur une branche partagée.
- `--force-with-lease` d'abord.
