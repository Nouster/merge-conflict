---
mot: LOG
titre: git log
niveau: 1
voir_aussi: [COMMIT, DIFF, REFLOG, BLAME]
docs:
  - titre: Documentation Git – git log
    url: https://git-scm.com/docs/git-log
defis:
  - affirmation: "`git log --oneline --graph` donne une vue d'ensemble de l'historique."
    reponse: vrai
    explication: "Une ligne par commit, avec les branches."
    phrase: "`--oneline --graph` pour une vue d'ensemble."
  - affirmation: "`git log` montre les commits supprimés par un reset."
    reponse: faux
    explication: "C'est le rôle de `reflog`."
    phrase: "Croire que `git log` montre les commits supprimés par un reset : c'est le rôle de `reflog`."
---

## Définition

**`git log`** affiche l'**historique** des commits, du plus récent au plus ancien : identifiant, auteur, date, message. De nombreuses options le filtrent ou le résument : `--oneline`, `--graph`, `--author`, `--since`, ou un chemin de fichier.

## Analogie

Le journal de bord d'un navire : chaque entrée datée raconte ce qui s'est passé, et on peut le relire pour comprendre comment on en est arrivé là.

## En pratique

```bash
git log --oneline --graph --all      # toutes les branches, en arbre
git log --author="Ada" --since="2 weeks ago"
git log -p -- src/Panier.java        # historique détaillé d'un fichier
```

## Pièges courants

- Se perdre dans un `git log` brut : utiliser `--oneline` et `--graph`.
- Croire que `git log` montre les commits supprimés par un reset : c'est le rôle de `reflog`.
- Écrire des messages de commit qui rendent le log inutile.

## À retenir

- L'historique des commits.
- `--oneline --graph` pour une vue d'ensemble.
- Filtrer par auteur, date ou fichier.
