---
mot: MELT
titre: "melt"
niveau: 2
voir_aussi: [ETL, RAW, BOXPLOT]
docs:
  - titre: "pandas – melt"
    url: https://pandas.pydata.org/docs/reference/api/pandas.melt.html
defis:
  - affirmation: "Après un `melt`, le tableau a en général plus de lignes."
    reponse: vrai
    explication: "Les colonnes sont dépilées."
    phrase: "Confondre avec `pivot` : `melt` allonge le tableau, `pivot` l'élargit."
  - affirmation: "`melt` sert à créer une colonne par année."
    reponse: faux
    explication: "C'est le rôle de `pivot`."
    phrase: "`melt` **dépile des colonnes en lignes** : on passe d'un tableau large (une colonne par année) à un tableau long (une colonne « année », une colonne « valeur »)."
---

## Définition

`melt` **dépile des colonnes en lignes** : on passe d'un tableau large (une colonne par année) à un tableau long (une colonne « année », une colonne « valeur »). C'est la forme attendue par beaucoup d'outils de visualisation. `pivot` fait le chemin inverse.

## Analogie

Transformer un planning affiché en grille en une liste de rendez-vous, un par ligne.

## En pratique

```python
import pandas as pd

large = pd.DataFrame({"pays": ["FR", "BE"],
                      "2023": [10, 7], "2024": [12, 8]})
long = large.melt(id_vars="pays", var_name="annee",
                  value_name="ventes")   # 2 colonnes -> 4 lignes
print(long)
```

## Pièges courants

- Oublier `id_vars` : la colonne identifiante est dépilée avec les autres, il faut la déclarer.
- Confondre avec `pivot` : `melt` allonge le tableau, `pivot` l'élargit.

## À retenir

- Large vers long : `melt`.
- Long vers large : `pivot`.
