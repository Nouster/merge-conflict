---
mot: PAIRPLOT
titre: "pairplot"
niveau: 3
voir_aussi: [SEABORN, SCATTERPLOT, JOINTPLOT]
docs:
  - titre: "seaborn – pairplot"
    url: https://seaborn.pydata.org/generated/seaborn.pairplot.html
defis:
  - affirmation: "Un pairplot croise chaque variable numérique avec chacune des autres."
    reponse: vrai
    explication: "La diagonale montre la distribution de chaque variable."
    phrase: "Il trace chaque variable numérique contre chacune des autres, avec les distributions sur la diagonale."
  - affirmation: "Un pairplot reste rapide et lisible avec cent colonnes."
    reponse: faux
    explication: "Il faudrait dix mille cases."
    phrase: "Tracer toutes les colonnes : le nombre de cases explose, choisissez quelques variables avec vars."
---

## Définition

La fonction **pairplot** de seaborn dresse **une matrice de graphiques deux à deux**. Il trace chaque variable numérique contre chacune des autres, avec les distributions sur la diagonale.

## Analogie

Un tournoi où chaque joueur affronte tous les autres.

## En pratique

```python
import pandas as pd
import seaborn as sns

df = pd.DataFrame({"a": [1, 2, 3, 4], "b": [2, 4, 5, 8],
                   "c": [9, 7, 4, 1]})
sns.pairplot(df, corner=True)  # un triangle suffit
```

## Pièges courants

- Tracer toutes les colonnes : le nombre de cases explose, choisissez quelques variables avec vars.
- Tracer des millions de points : échantillonnez, sinon le nuage devient une tache.

## À retenir

- Vue d'ensemble des relations.
- À réserver à peu de colonnes.
