---
mot: HIST
titre: "Histogramme"
niveau: 2
voir_aussi: [BAR, KURTOSIS]
docs:
  - titre: "Matplotlib – pyplot.hist"
    url: https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.hist.html
defis:
  - affirmation: "Le nombre d'intervalles peut changer l'allure d'un histogramme."
    reponse: vrai
    explication: "Un découpage grossier cache des détails."
    phrase: "La forme change avec le nombre d'intervalles."
  - affirmation: "Un histogramme sert à comparer des catégories sans ordre."
    reponse: faux
    explication: "Il découpe une grandeur continue."
    phrase: "Un histogramme **découpe une grandeur continue en intervalles et compte les observations de chacun**."
---

## Définition

Un histogramme **découpe une grandeur continue en intervalles et compte les observations de chacun**. Il montre la forme d'une distribution, là où le diagramme en barres compare des catégories.

## Analogie

Trier des pièces par tranche de poids dans des bocaux alignés : le remplissage dessine la répartition.

## En pratique

```python
import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(0)
durees = rng.exponential(scale=3, size=500)
plt.hist(durees, bins=20)  # 20 intervalles
plt.show()
```

## Pièges courants

- Garder le nombre d'intervalles par défaut sans regarder : en essayer plusieurs avant de conclure.
- Comparer deux groupes avec des intervalles différents : fixer les mêmes bornes pour les deux.

## À retenir

- Intervalles sur une grandeur continue.
- La forme change avec le nombre d'intervalles.
