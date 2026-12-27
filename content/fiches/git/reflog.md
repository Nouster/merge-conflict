---
mot: REFLOG
titre: git reflog
niveau: 3
voir_aussi: [RESET, HEAD, LOG, AMEND]
docs:
  - titre: Documentation Git – git reflog
    url: https://git-scm.com/docs/git-reflog
defis:
  - affirmation: "Le reflog est partagé avec le serveur et les collègues."
    reponse: faux
    explication: "Il est local à ta machine."
    phrase: "Oublier que le reflog est local : il n'existe pas sur le serveur ni chez les collègues."
  - affirmation: "Le reflog retrouve des commits après un `reset --hard`."
    reponse: vrai
    explication: "Les commits déjà faits ne sont pas perdus."
    phrase: "Retrouve les commits « perdus »."
---

## Définition

**`git reflog`** est le journal local de **tous les déplacements de HEAD** : commits, changements de branche, resets, rebases. Même un commit qui n'apparaît plus dans `git log` (après un `reset --hard` ou un rebase raté) y figure encore, pendant 30 jours par défaut (90 pour les entrées toujours accessibles). C'est le filet de sécurité de Git.

## Analogie

L'historique de navigation d'un navigateur : même si vous avez fermé l'onglet, vous retrouvez la page que vous aviez visitée.

## En pratique

```bash
git reset --hard HEAD~2           # oups, deux commits « perdus »
git reflog
# a1b2c3d HEAD@{0}: reset: moving to HEAD~2
# f4e5d6c HEAD@{1}: commit: feat(panier): total TTC
git reset --hard HEAD@{1}         # retour juste avant l'erreur
```

## Pièges courants

- Croire qu'un `reset --hard` est irréversible pour des commits déjà faits.
- Oublier que le reflog est local : il n'existe pas sur le serveur ni chez les collègues.
- Compter sur lui pour des modifications jamais commitées : elles ne sont pas dedans.

## À retenir

- Journal de tous les mouvements de HEAD.
- Retrouve les commits « perdus ».
- Local et limité dans le temps.
