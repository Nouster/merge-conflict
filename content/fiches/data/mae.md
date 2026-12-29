---
mot: MAE
titre: "MAE (erreur absolue moyenne)"
niveau: 1
voir_aussi: [MEDAE, MAPE, RMSLE]
docs:
  - titre: "scikit-learn – mean_absolute_error"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.mean_absolute_error.html
defis:
  - affirmation: "La MAE s'exprime dans la même unité que la cible."
    reponse: vrai
    explication: "On moyenne des écarts sans les mettre au carré."
    phrase: "Même unité que la cible."
  - affirmation: "Des écarts de signes opposés s'annulent dans la MAE."
    reponse: faux
    explication: "La valeur absolue retire le signe."
    phrase: "Faire la moyenne des écarts avec leur signe : les erreurs s'annulent, il faut prendre les valeurs absolues."
---

## Définition

La **MAE est la moyenne des écarts absolus entre prédictions et valeurs réelles**. Elle s'exprime dans l'unité de la cible, ce qui la rend facile à expliquer.

## Analogie

Aux fléchettes, on note à combien de centimètres tombe chaque tir, sans se soucier du côté, puis on fait la moyenne.

## En pratique

```python
from sklearn.metrics import mean_absolute_error

reel = [10, 20, 30]
prevu = [12, 18, 33]
print(mean_absolute_error(reel, prevu))  # (2 + 2 + 3) / 3
```

## Pièges courants

- Faire la moyenne des écarts avec leur signe : les erreurs s'annulent, il faut prendre les valeurs absolues.
- Comparer des MAE de cibles différentes : 5 euros et 5 kilos ne se comparent pas, il faut une mesure relative.

## À retenir

- Même unité que la cible.
- Moins sensible aux grosses erreurs que la RMSE.
