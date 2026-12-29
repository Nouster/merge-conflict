---
mot: CATEGORY
titre: "category (type catégoriel pandas)"
niveau: 2
voir_aussi: [DTYPE, CAST]
docs:
  - titre: "pandas – Categorical data"
    url: https://pandas.pydata.org/docs/user_guide/categorical.html
defis:
  - affirmation: "L'ordre entre les valeurs d'une catégorie doit être déclaré."
    reponse: vrai
    explication: "Sans ordered=True, pas de comparaison de rang."
    phrase: "L'ordre est facultatif et se déclare."
  - affirmation: "Le type catégoriel profite surtout aux identifiants uniques."
    reponse: faux
    explication: "Sans répétition, il n'y a presque rien à gagner."
    phrase: "Convertir un identifiant presque unique en catégorie : garder le texte, le gain mémoire disparaît."
---

## Définition

Le type **category** représente une colonne à **liste finie de valeurs** : pandas stocke chaque libellé une fois, puis des **codes entiers**. On gagne de la mémoire et l'on peut définir un ordre métier.

## Analogie

Le menu numéroté d'un restaurant : la cuisine reçoit « 12 » au lieu de recopier le nom complet du plat.

## En pratique

```python
import pandas as pd

tailles = pd.CategoricalDtype(["S", "M", "L"], ordered=True)
s = pd.Series(["L", "S", "M", "S"]).astype(tailles)
s.sort_values()   # S, S, M, L : ordre métier, pas alphabétique
s.cat.codes       # 2, 0, 1, 0
```

## Pièges courants

- Convertir un identifiant presque unique en catégorie : garder le texte, le gain mémoire disparaît.
- Prendre les codes pour des quantités : ce sont des étiquettes, leurs écarts n'ont pas de sens.

## À retenir

- Utile quand les libellés se répètent beaucoup.
- L'ordre est facultatif et se déclare.
