---
mot: MARGINAL
titre: "Distribution marginale"
niveau: 2
voir_aussi: [SIMPSON, BINS]
docs:
  - titre: "pandas – crosstab"
    url: https://pandas.pydata.org/docs/reference/api/pandas.crosstab.html
defis:
  - affirmation: "Deux distributions jointes différentes peuvent avoir les mêmes marginales."
    reponse: vrai
    explication: "Les totaux perdent l'information sur le lien."
    phrase: "Deux jointes différentes peuvent avoir les mêmes marges."
  - affirmation: "Les totaux de chaque variable suffisent à connaître leur lien."
    reponse: faux
    explication: "Seule la distribution jointe le montre."
    phrase: "Déduire un lien entre deux variables à partir de leurs seuls totaux : il faut regarder la distribution jointe."
---

## Définition

La distribution **marginale** décrit **une seule variable, en ignorant les autres**. La distribution jointe croise les variables ; la conditionnelle fixe la valeur de l'une d'elles.

## Analogie

Les totaux écrits au bord d'un tableau à double entrée : ils oublient le détail des cases.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"ville": ["A", "A", "B", "B"], "achat": [1, 0, 1, 1]})
table = pd.crosstab(df["ville"], df["achat"], margins=True)  # totaux au bord
print(table)
```

## Pièges courants

- Déduire un lien entre deux variables à partir de leurs seuls totaux : il faut regarder la distribution jointe.
- Confondre avec la distribution conditionnelle : celle-ci ne garde que les lignes qui vérifient une condition.

## À retenir

- Une variable, les autres ignorées.
- Deux jointes différentes peuvent avoir les mêmes marges.
