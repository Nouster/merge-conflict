---
mot: ABORT
titre: --abort
niveau: 2
voir_aussi: [MERGE, CONFLICT, REBASE, MERGETOOL]
docs:
  - titre: Documentation Git – git merge
    url: https://git-scm.com/docs/git-merge
defis:
  - affirmation: "`git merge --abort` perd le travail d'avant la fusion."
    reponse: faux
    explication: "Il remet l'état d'avant la fusion, rien d'avant n'est perdu."
    phrase: "Résoudre à moitié puis annuler : le travail de résolution est perdu."
  - affirmation: "On peut annuler un rebase en cours avec `git rebase --abort`."
    reponse: vrai
    explication: "Cela remet la branche comme avant."
    phrase: "Retour à l'état d'avant."
---

## Définition

**`--abort`** **annule** une fusion, un rebase ou un cherry-pick **en cours** et remet le dépôt dans l'état d'avant. C'est le bouton de sortie quand un conflit paraît trop gros.

## Analogie

Un bouton d'arrêt d'urgence : la machine revient à sa position de départ.

## En pratique

```bash
git merge idee                # conflits partout
git merge --abort             # retour à l'état d'avant
git rebase main               # même idée avec un rebase
git rebase --abort
```

## Pièges courants

- Résoudre à moitié puis annuler : le travail de résolution est perdu.
- Lancer `--abort` alors que la fusion est déjà terminée : rien à annuler.

## À retenir

- Retour à l'état d'avant.
- Existe pour merge, rebase et cherry-pick.
