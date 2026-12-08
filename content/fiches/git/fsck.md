---
mot: FSCK
titre: Fsck
niveau: 3
voir_aussi: [REFLOG, STASH, RESET]
docs:
  - titre: Documentation Git – git fsck
    url: https://git-scm.com/docs/git-fsck
defis:
  - affirmation: "`git gc` finit par effacer les objets orphelins."
    reponse: vrai
    explication: "Il faut agir avant son passage."
    phrase: "Attendre trop longtemps : le ramasse-miettes (`git gc`) finit par effacer les objets orphelins."
  - affirmation: "`git fsck` est le premier réflexe pour retrouver un commit perdu."
    reponse: faux
    explication: "Le reflog suffit presque toujours ; fsck est le dernier recours."
    phrase: "Dernier recours après le reflog."
---

## Définition

**`git fsck`** vérifie l'**intégrité** des objets du dépôt et liste les objets **orphelins** (*dangling*) : des commits qu'aucune branche ni aucun journal ne référence, comme un `stash` supprimé par erreur.

## Analogie

Faire l'inventaire d'un entrepôt et trouver, au fond d'une allée, des cartons qu'aucune étiquette ne mentionne plus.

## En pratique

```bash
git fsck --lost-found
# dangling commit 7f3e2a1…
git show 7f3e2a1            # c'est bien le stash perdu
git stash apply 7f3e2a1
```

## Pièges courants

- Attendre trop longtemps : le ramasse-miettes (`git gc`) finit par effacer les objets orphelins.
- La lancer avant d'avoir regardé le `reflog`, qui suffit presque toujours.

## À retenir

- Vérifie le dépôt, trouve les commits orphelins.
- Dernier recours après le reflog.
- Agir avant le passage de `git gc`.
