---
mot: MEDAE
titre: "MedAE (erreur absolue médiane)"
niveau: 1
voir_aussi: [MAE, OUTLIER]
docs:
  - titre: "scikit-learn – Median absolute error"
    url: https://scikit-learn.org/stable/modules/model_evaluation.html#median-absolute-error
defis:
  - affirmation: "La MedAE est peu sensible à une erreur énorme isolée."
    reponse: vrai
    explication: "La médiane ignore l'extrême."
    phrase: "les extrêmes pèsent très peu"
  - affirmation: "La MedAE est la moyenne des erreurs absolues."
    reponse: faux
    explication: "C'est la médiane."
    phrase: "la MAE fait une moyenne, la MedAE prend la valeur du milieu"
---

## Définition

La MedAE est la **médiane des erreurs absolues**. La moitié des prédictions se trompent moins que cette valeur, et les extrêmes pèsent très peu.

## Analogie

Le temps de trajet typique : un jour de grève ne le change presque pas.

## En pratique

```python
from sklearn.metrics import median_absolute_error

y_true = [10, 12, 14, 16]
y_pred = [11, 12, 15, 90]
print(median_absolute_error(y_true, y_pred))  # 1.0
```

## Pièges courants

- La suivre seule : elle cache les grosses erreurs, regarder aussi le maximum ou la MAE.
- La confondre avec la MAE : la MAE fait une moyenne, la MedAE prend la valeur du milieu.

## À retenir

- Robuste aux extrêmes.
- Ne dit rien des pires cas.
