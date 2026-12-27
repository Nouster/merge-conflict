---
mot: "GC"
titre: "git gc"
niveau: 3
voir_aussi: [PACKFILE, LOOSE]
docs:
  - titre: "Documentation Git – git gc"
    url: https://git-scm.com/docs/git-gc
defis:
  - affirmation: "`gc` supprime les commits des branches."
    reponse: faux
    explication: "Il ne touche qu'à l'inutile."
    phrase: "Lancer `--prune=now` pendant une autre opération."
  - affirmation: "Git le lance parfois seul."
    reponse: vrai
    explication: "Il compresse la base."
    phrase: "Il compresse la base."
---

## Définition

**`git gc`** **fait le ménage** : il empaquette et supprime les objets inutiles.

## Analogie

Les éboueurs du dépôt.

## En pratique

```bash
git gc
git count-objects -v
```

## Pièges courants

- Lancer `--prune=now` pendant une autre opération.
- Attendre qu'il récupère une erreur.

## À retenir

- Il compresse la base.
- Les objets récents sont gardés un temps.
