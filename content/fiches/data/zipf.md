---
mot: ZIPF
titre: "Loi de Zipf"
niveau: 3
voir_aussi: [POISSON, PARETO, STOPWORD]
docs:
  - titre: "NumPy – Generator.zipf"
    url: https://numpy.org/doc/stable/reference/random/generated/numpy.random.Generator.zipf.html
defis:
  - affirmation: "Dans un texte, quelques mots très fréquents dominent une longue traîne de mots rares."
    reponse: vrai
    explication: "C'est la signature de la loi."
    phrase: "Quelques éléments très fréquents côtoient une longue traîne d'éléments rares."
  - affirmation: "La loi de Zipf décrit des valeurs réparties uniformément."
    reponse: faux
    explication: "Elle est au contraire très déséquilibrée."
    phrase: "Supposer un trafic uniforme : quelques clés concentrent les requêtes, testez la charge avec une distribution biaisée."
---

## Définition

La **loi de Zipf** dit que **la fréquence d'un élément décroît à peu près comme l'inverse de son rang**. Quelques éléments très fréquents côtoient une longue traîne d'éléments rares.

## Analogie

Une playlist : trois tubes passent en boucle, des milliers de titres presque jamais.

## En pratique

```python
import numpy as np

rng = np.random.default_rng(0)
x = rng.zipf(a=2.0, size=1000)  # a > 1 obligatoire
print(np.bincount(x)[1:4])      # le rang 1 écrase le reste
```

## Pièges courants

- Supposer un trafic uniforme : quelques clés concentrent les requêtes, testez la charge avec une distribution biaisée.
- Résumer par la moyenne : la traîne la fausse, regardez médiane et percentiles.

## À retenir

- Fréquence ∝ 1 / rang (à peu près).
- Utile pour les caches.
