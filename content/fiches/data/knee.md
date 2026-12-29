---
mot: KNEE
titre: "Knee (point de coude)"
niveau: 3
voir_aussi: [INERTIA, KMEANS, WCSS]
docs:
  - titre: "kneed – Documentation"
    url: https://kneed.readthedocs.io/en/stable/
defis:
  - affirmation: "Le point de coude marque là où le gain commence à s'essouffler."
    reponse: vrai
    explication: "Au-delà, les bénéfices diminuent."
    phrase: "Le knee est **le point d'une courbe au-delà duquel le gain supplémentaire devient faible**."
  - affirmation: "Toute courbe d'inertie présente un coude net et indiscutable."
    reponse: faux
    explication: "Il est parfois absent."
    phrase: "Forcer un coude sur une courbe lisse : le choix devient arbitraire, croisez avec la silhouette ou le besoin métier."
---

## Définition

Le knee est **le point d'une courbe au-delà duquel le gain supplémentaire devient faible**. On l'utilise pour choisir un nombre de clusters ou de passages à récupérer, sans le fixer à l'œil.

## Analogie

La troisième part de pizza : après elle, chaque part apporte moins de plaisir.

## En pratique

```python
from kneed import KneeLocator

k = [1, 2, 3, 4, 5, 6]
inertie = [1000, 500, 250, 120, 105, 95]
kl = KneeLocator(k, inertie, curve="convex",
                 direction="decreasing")
print(kl.knee)
```

## Pièges courants

- Forcer un coude sur une courbe lisse : le choix devient arbitraire, croisez avec la silhouette ou le besoin métier.
- Se tromper sur la forme de la courbe : précisez `curve` et `direction`, sinon le résultat n'a pas de sens.

## À retenir

- Point des rendements décroissants.
- Une aide, pas une preuve.
