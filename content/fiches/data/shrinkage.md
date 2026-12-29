---
mot: SHRINKAGE
titre: "Rétrécissement (shrinkage)"
niveau: 1
voir_aussi: [ELASTIC, BETA, OVERFIT]
docs:
  - titre: "scikit-learn – Ridge"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Ridge.html
defis:
  - affirmation: "Plus la pénalité est forte, meilleur est le modèle."
    reponse: faux
    explication: "Trop fort, il sous-apprend."
    phrase: "Monter la pénalité sans limite : le modèle finit par sous-apprendre."
  - affirmation: "Le rétrécissement peut réduire le surapprentissage."
    reponse: vrai
    explication: "Il limite les coefficients extrêmes."
    phrase: "Coefficients plus petits, modèle plus sage."
---

## Définition

Le **shrinkage** consiste à **tirer les coefficients vers zéro**. Le modèle devient un peu moins fidèle à l'entraînement, mais souvent plus stable sur de nouvelles données.

## Analogie

Une laisse : le chien avance, sans partir dans tous les sens.

## En pratique

```python
from sklearn.linear_model import Ridge

X, y = [[1], [2], [3]], [2, 4, 6]
for alpha in (0.01, 10):                   # force de la laisse
    m = Ridge(alpha=alpha).fit(X, y)
    print(alpha, m.coef_)                  # plus alpha monte, plus c'est petit
```

## Pièges courants

- Monter la pénalité sans limite : le modèle finit par sous-apprendre.
- Pénaliser des variables d'échelles différentes : standardiser avant.

## À retenir

- Coefficients plus petits, modèle plus sage.
- La force se règle.
