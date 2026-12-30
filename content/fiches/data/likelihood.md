---
mot: LIKELIHOOD
titre: Vraisemblance (likelihood)
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Vraisemblance (likelihood)
  url: https://scikit-learn.org/stable/modules/linear_model.html
defis:
- affirmation: Le maximum de vraisemblance choisit les paramètres qui rendent les données les plus plausibles.
  reponse: vrai
  explication: On cherche les paramètres qui la maximisent.
  phrase: On cherche les paramètres qui la maximisent
- affirmation: La vraisemblance est la probabilité que les paramètres soient vrais.
  reponse: faux
  explication: Elle décrit la plausibilité des données sachant eux.
  phrase: 'La lire comme la probabilité des paramètres : elle décrit la plausibilité des données sachant eux.'
---

## Définition

La vraisemblance mesure **à quel point des paramètres rendent les données observées plausibles**. L'ajuster au maximum est une façon courante d'entraîner un modèle.

## Analogie

Chercher quel réglage d'un four explique le mieux le gâteau obtenu.

## En pratique

```python
from math import prod

data = [1, 1, 0, 1]
for p in (0.5, 0.75):
    # vraisemblance de p pour ces données
    print(p, prod(p if x else 1 - p for x in data))
```

## Pièges courants

- La lire comme la probabilité des paramètres : elle décrit la plausibilité des données sachant eux.
- Multiplier des milliers de petites valeurs : on additionne leurs logarithmes.

## À retenir

- On cherche les paramètres qui la maximisent
- Travailler avec le logarithme
