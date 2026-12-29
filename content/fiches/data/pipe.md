---
mot: PIPE
titre: "pipe (enchaîner des étapes)"
niveau: 3
voir_aussi: [COMPOSE, PIPELINE]
docs:
  - titre: "pandas – DataFrame.pipe"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.pipe.html
  - titre: "Python – subprocess"
    url: https://docs.python.org/3/library/subprocess.html
defis:
  - affirmation: "La méthode pipe passe l'objet entier à la fonction."
    reponse: vrai
    explication: "La chaîne reste lisible."
    phrase: "La méthode `pipe` **passe l'objet entier à une fonction, pour enchaîner des étapes dans l'ordre de lecture**."
  - affirmation: "La méthode pipe applique la fonction ligne par ligne."
    reponse: faux
    explication: "Elle reçoit tout le DataFrame."
    phrase: "Confondre avec `apply` : `pipe` donne tout le DataFrame à la fonction, `apply` la lance par colonne ou par ligne."
---

## Définition

La méthode `pipe` **passe l'objet entier à une fonction, pour enchaîner des étapes dans l'ordre de lecture**. L'idée vient des tubes Unix, où la sortie d'un programme alimente le suivant.

## Analogie

Une chaîne de montage : la pièce passe d'un poste au suivant.

## En pratique

```python
import pandas as pd

def nettoyer(df):
    return df.dropna()

def noter(df, bonus):
    return df.assign(score=df["x"] + bonus)

df = pd.DataFrame({"x": [1.0, None, 3.0]})
print(df.pipe(nettoyer).pipe(noter, bonus=10))
```

## Pièges courants

- Confondre avec `apply` : `pipe` donne tout le DataFrame à la fonction, `apply` la lance par colonne ou par ligne.
- Attendre la fin d'un processus avec un tube plein : il se bloque, lisez la sortie avec `communicate()`.

## À retenir

- La sortie d'une étape nourrit la suivante.
- Lisible de gauche à droite.
