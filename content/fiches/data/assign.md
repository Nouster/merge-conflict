---
mot: ASSIGN
titre: "assign"
niveau: 3
voir_aussi: [FILLNA, AGG, PIPE]
docs:
  - titre: "pandas – DataFrame.assign"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.assign.html
defis:
  - affirmation: "`assign` laisse le DataFrame d'origine inchangé."
    reponse: vrai
    explication: "Elle renvoie un nouvel objet."
    phrase: "Renvoie une copie."
  - affirmation: "`df.assign(y=1)` seul ajoute la colonne à `df`."
    reponse: faux
    explication: "Le résultat est perdu s'il n'est pas affecté."
    phrase: "Appeler `df.assign(...)` seul et attendre une colonne dans `df` : récupérer le DataFrame renvoyé."
---

## Définition

`assign` **ajoute ou remplace des colonnes en renvoyant un nouveau DataFrame**. Elle se chaîne avec d'autres méthodes, ce qui rend un pipeline de préparation lisible et sans effet de bord.

## Analogie

Photocopier un tableau puis ajouter une colonne sur la copie : l'original reste intact.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"x": [1.0, 2.0, 3.0]})
out = df.assign(
    centre=lambda d: d.x - d.x.mean(),   # calculé sur d
    double=lambda d: d.centre * 2,       # réutilise centre
)
print(list(df.columns))    # ['x']
print(list(out.columns))   # ['x', 'centre', 'double']
```

## Pièges courants

- Appeler `df.assign(...)` seul et attendre une colonne dans `df` : récupérer le DataFrame renvoyé.
- Référencer l'ancienne variable au milieu d'une chaîne : passer une `lambda` pour viser le tableau courant.

## À retenir

- Renvoie une copie.
- Une `lambda` reçoit le DataFrame en cours.
- Pratique dans les chaînes de méthodes.
