---
mot: STUDENT
titre: "Loi de Student"
niveau: 2
voir_aussi: [PVALUE, CLT, ANCOVA]
docs:
  - titre: "SciPy – scipy.stats.t"
    url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.t.html
defis:
  - affirmation: "Avec beaucoup de degrés de liberté, la loi t approche la normale."
    reponse: vrai
    explication: "L'incertitude sur l'écart-type diminue."
    phrase: "Tend vers la normale."
  - affirmation: "Pour 5 valeurs, le seuil 1,96 convient."
    reponse: faux
    explication: "Le quantile t est plus grand."
    phrase: "Utiliser 1,96 pour un échantillon de 5 valeurs : prendre le quantile de la loi t."
---

## Définition

La loi de **Student** décrit la moyenne standardisée quand **l'écart-type est estimé sur l'échantillon**, pour des données normales. Ses **queues plus épaisses** traduisent cette incertitude.

## Analogie

Estimer la durée d'un trajet après trois essais : on prévoit plus de marge qu'après trois cents.

## En pratique

```python
from scipy import stats

stats.t.ppf(0.975, df=4)     # environ 2.78
stats.t.ppf(0.975, df=1000)  # environ 1.96, comme la normale
```

## Pièges courants

- Utiliser 1,96 pour un échantillon de 5 valeurs : prendre le quantile de la loi t.
- Croire que la loi corrige des données très asymétriques : vérifier la forme ou choisir un autre test.

## À retenir

- Queues épaisses à petit effectif.
- Tend vers la normale.
