---
mot: STASH
titre: Stash
niveau: 2
voir_aussi: [STATUS, ADD, CHECKOUT]
docs:
  - titre: Documentation Git – git stash
    url: https://git-scm.com/docs/git-stash
defis:
  - affirmation: "Les fichiers non suivis ne sont pas mis de côté par `git stash` sans `-u`."
    reponse: vrai
    explication: "Il faut l'ajouter."
    phrase: "Croire que les fichiers non suivis sont mis de côté : il faut `-u`."
  - affirmation: "`stash` est plus sûr qu'un commit de travail sur une branche."
    reponse: faux
    explication: "C'est l'inverse."
    phrase: "Utiliser stash au lieu d'un commit de travail sur une branche : moins sûr."
---

## Définition

**`git stash`** met de côté les modifications en cours (indexées ou non) et remet le dossier dans l'état du dernier commit. On peut alors changer de branche, corriger une urgence, puis récupérer son travail avec `git stash pop`. Les mises de côté forment une **pile**.

## Analogie

Ranger son bureau dans un tiroir pour recevoir un visiteur, puis tout ressortir à l'identique une fois qu'il est parti.

## En pratique

```bash
git stash push -m "panier en cours"
git switch hotfix/paiement        # traiter l'urgence
git switch feat/panier-ttc
git stash list                    # stash@{0}: On feat/panier-ttc: panier en cours
git stash pop                     # récupérer et retirer de la pile
```

## Pièges courants

- Oublier ses mises de côté : la pile grossit et on ne sait plus ce qu'elle contient.
- Croire que les fichiers non suivis sont mis de côté : il faut `-u`.
- Utiliser stash au lieu d'un commit de travail sur une branche : moins sûr.

## À retenir

- Mettre de côté sans commiter.
- `pop` pour récupérer.
- Nommer ses mises de côté avec `-m`.
