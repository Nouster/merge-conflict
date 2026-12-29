---
mot: AGG
titre: "agg"
niveau: 3
voir_aussi: [ROLLING, DESCRIBE, ASSIGN]
docs:
  - titre: "pandas – DataFrameGroupBy.agg"
    url: https://pandas.pydata.org/docs/reference/api/pandas.api.typing.DataFrameGroupBy.agg.html
defis:
  - affirmation: "`agg` après `groupby` réduit le tableau à une ligne par groupe."
    reponse: vrai
    explication: "C'est une réduction."
    phrase: "Une ligne par groupe."
  - affirmation: "`agg` conserve toujours une ligne par ligne d'origine."
    reponse: faux
    explication: "C'est le rôle de `transform`."
    phrase: "Attendre une ligne par ligne d'origine : utiliser `transform` pour conserver la taille du tableau."
---

## Définition

`agg` **résume chaque groupe avec une ou plusieurs fonctions**. L'agrégation nommée donne des colonnes claires, pratique pour fabriquer des variables par client ou par produit.

## Analogie

Un relevé mensuel : toutes les opérations d'un compte deviennent quelques chiffres.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"id": [1, 1, 2], "montant": [10, 30, 5]})
g = df.groupby("id").agg(
    total=("montant", "sum"),     # colonne, fonction
    maxi=("montant", "max"),
)
print(g.loc[1, "total"], g.loc[2, "maxi"])   # 40 5
```

## Pièges courants

- Agréger des événements postérieurs à la date de prédiction : filtrer avant, sinon le futur fuit dans les variables.
- Attendre une ligne par ligne d'origine : utiliser `transform` pour conserver la taille du tableau.

## À retenir

- Une ligne par groupe.
- Agrégation nommée : `nom=(colonne, fonction)`.
- `transform` garde l'index d'origine.
