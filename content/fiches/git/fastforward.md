---
mot: FASTFORWARD
titre: Fast-forward
niveau: 2
voir_aussi: [MERGE, PARENT, DIVERGENCE, BRANCHE]
docs:
  - titre: Documentation Git – git merge
    url: https://git-scm.com/docs/git-merge
defis:
  - affirmation: "Un fast-forward crée toujours un commit de fusion."
    reponse: faux
    explication: "Il se contente d'avancer le pointeur de la branche : aucun commit n'est créé."
    phrase: "Croire qu'il y a toujours un commit de fusion : pas dans ce cas."
  - affirmation: "Un fast-forward n'est possible que si la branche cible n'a pas avancé."
    reponse: vrai
    explication: "Sinon il faut un vrai commit de fusion."
    phrase: "`--no-ff` force le commit de fusion."
---

## Définition

Un **fast-forward** est une fusion où la branche cible **n'a rien de nouveau** : Git **avance simplement son pointeur** jusqu'au bout de l'autre branche. Aucun commit de fusion n'est créé et l'historique reste linéaire.

## Analogie

Avancer un marque-page dans un livre que personne d'autre n'a lu plus loin.

## En pratique

```bash
git switch main
git merge idee             # « Fast-forward » si main n'a pas bougé
git merge --no-ff idee     # force un commit de fusion pour garder la trace
```

## Pièges courants

- Croire qu'il y a toujours un commit de fusion : pas dans ce cas.
- Utiliser `--no-ff` partout sans raison : l'historique se remplit de commits de fusion inutiles.

## À retenir

- Le pointeur avance, rien n'est créé.
- `--no-ff` force le commit de fusion.
