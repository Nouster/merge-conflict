---
mot: WHISKER
titre: "Whisker (moustache)"
niveau: 2
voir_aussi: [BOXPLOT, IQR, OUTLIER]
docs:
  - titre: "Matplotlib – boxplot"
    url: https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.boxplot.html
defis:
  - affirmation: "La limite des moustaches est un réglage que l'on peut changer."
    reponse: vrai
    explication: "Matplotlib l'expose avec `whis`."
    phrase: "Comparer deux graphiques sans vérifier la règle : le paramètre `whis` change ce qui paraît extrême."
  - affirmation: "Une moustache atteint toujours le maximum des données."
    reponse: faux
    explication: "Les points trop loin sont à part."
    phrase: "Croire que la moustache va toujours au minimum et au maximum : par défaut, les points trop loin restent à part."
---

## Définition

Un whisker est la **moustache d'un box plot : le trait qui prolonge la boîte vers les valeurs éloignées**. Par convention courante, il s'arrête à la dernière donnée située à moins de 1,5 fois l'écart interquartile de la boîte.

## Analogie

La longueur d'une laisse : ce qui reste à portée est relié, ce qui est plus loin est signalé à part.

## En pratique

```python
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

donnees = [1, 10, 11, 12, 13, 14, 30]
res = plt.boxplot(donnees, whis=1.5)   # portée des moustaches
print(res["fliers"][0].get_ydata())    # points laissés au-delà
```

## Pièges courants

- Croire que la moustache va toujours au minimum et au maximum : par défaut, les points trop loin restent à part.
- Comparer deux graphiques sans vérifier la règle : le paramètre `whis` change ce qui paraît extrême.

## À retenir

- Moustache : jusqu'à la dernière donnée dans la limite.
- 1,5 IQR est une convention réglable.
