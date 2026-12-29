---
mot: GAUSSIAN
titre: Gaussian (loi normale, gaussien)
niveau: 3
voir_aussi: [NORMAL, GMM, DISTRIBUTION]
docs:
  - titre: scikit-learn – Naive Bayes
    url: https://scikit-learn.org/stable/modules/naive_bayes.html
defis:
  - affirmation: "Une loi gaussienne est décrite par sa moyenne et sa variance."
    reponse: vrai
    explication: "Deux paramètres suffisent."
    phrase: "Moyenne et variance suffisent à la décrire."
  - affirmation: "`GaussianNB` suppose les variables dépendantes entre elles dans chaque classe."
    reponse: faux
    explication: "Il les suppose indépendantes."
    phrase: "Oublier l'hypothèse d'indépendance de `GaussianNB` : des variables redondantes comptent double, les réduire avant."
---

## Définition

« Gaussian » qualifie ce qui repose sur **la loi normale, la courbe en cloche** fixée par une moyenne et une variance. On la trouve dans un classifieur bayésien naïf, un filtre de lissage ou un modèle de mélange.

## Analogie

Les tailles d'adultes d'une même population : beaucoup près du milieu, peu aux extrêmes.

## En pratique

```python
from sklearn.datasets import load_iris
from sklearn.naive_bayes import GaussianNB

X, y = load_iris(return_X_y=True)
modele = GaussianNB().fit(X, y)   # une cloche par classe et variable
print(modele.theta_.shape, modele.score(X, y))
```

## Pièges courants

- Oublier l'hypothèse d'indépendance de `GaussianNB` : des variables redondantes comptent double, les réduire avant.
- Supposer une cloche sur des données très asymétriques : le modèle se trompe, transformer ou changer de loi.

## À retenir

- Moyenne et variance suffisent à la décrire.
- Toujours regarder l'histogramme avant de la supposer.
