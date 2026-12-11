---
mot: SHALLOW
titre: Clone superficiel
niveau: 2
voir_aussi: [CLONE, FETCH, SPARSE, REMOTE]
docs:
  - titre: Documentation Git – git clone
    url: https://git-scm.com/docs/git-clone
defis:
  - affirmation: "Un clone superficiel contient tout l'historique mais pas les fichiers."
    reponse: faux
    explication: "C'est l'inverse : les fichiers sont là, mais l'historique est tronqué."
    phrase: "Lancer `git log` ou `git blame` dessus : l'historique s'arrête à la profondeur demandée."
  - affirmation: "`git clone --depth 1` ne récupère que le dernier commit."
    reponse: vrai
    explication: "Il est plus rapide et plus léger."
    phrase: "`--unshallow` complète."
---

## Définition

Un **clone superficiel** (*shallow*) ne récupère que **les derniers commits** (`--depth 1`). Il est **plus rapide et léger**, ce qui convient à l'intégration continue, mais l'historique est incomplet.

## Analogie

Ne photocopier que la dernière page d'un classeur : plus rapide, mais on ne remonte pas le temps.

## En pratique

```bash
git clone --depth 1 https://github.com/equipe/projet.git
git fetch --unshallow        # récupère tout l'historique plus tard
```

## Pièges courants

- Lancer `git log` ou `git blame` dessus : l'historique s'arrête à la profondeur demandée.
- Pousser depuis un clone superficiel : possible, mais avec des limites.

## À retenir

- Historique tronqué, fichiers complets.
- `--unshallow` complète.
