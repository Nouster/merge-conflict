---
mot: "COMPARE"
titre: "Vue de comparaison"
niveau: 1
voir_aussi: ["DIFF", "PULLREQUEST"]
docs:
  - titre: "Documentation GitHub – Vue de comparaison"
    url: https://docs.github.com/en/pull-requests/get-started/reviewing-pull-requests-quickstart
defis:
  - affirmation: "Comparer fusionne les branches."
    reponse: faux
    explication: "Comparer ne change rien."
    phrase: "Comparer dans le mauvais sens."
  - affirmation: "On peut aussi comparer en local avec `git diff`."
    reponse: vrai
    explication: "La comparaison précède la pull request."
    phrase: "La comparaison précède la pull request."
---

## Définition

La page **compare** montre les **différences entre deux branches**, avant d'ouvrir une pull request.

## Analogie

Deux photos posées côte à côte.

## En pratique

```bash
git diff main...ma-branche
git log main..ma-branche --oneline
```

## Pièges courants

- Comparer dans le mauvais sens.
- Oublier de pousser avant de comparer en ligne.

## À retenir

- La comparaison précède la pull request.
- Elle liste commits et fichiers.
