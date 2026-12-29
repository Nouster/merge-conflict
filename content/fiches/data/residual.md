---
mot: RESIDUAL
titre: "Résidu"
niveau: 1
voir_aussi: [RESIDUALS, PREDICTION, OLS]
docs:
  - titre: "scikit-learn – PredictionErrorDisplay"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.PredictionErrorDisplay.html
defis:
  - affirmation: "Un motif dans les résidus signale que le modèle a manqué quelque chose."
    reponse: vrai
    explication: "De bons résidus ressemblent à du bruit."
    phrase: "Un motif visible signale un modèle incomplet."
  - affirmation: "Un bon score global dispense d'examiner les résidus."
    reponse: faux
    explication: "Il peut cacher une erreur systématique."
    phrase: "Ne regarder que le score global : une courbe oubliée se voit dans le graphique des résidus, pas dans une moyenne."
---

## Définition

Un **residual est l'écart entre la valeur observée et la valeur prédite**. Étudier ces écarts montre ce que le modèle n'a pas su capter.

## Analogie

La différence entre le devis et la facture : une surprise isolée passe, une surprise systématique révèle un oubli.

## En pratique

```python
import numpy as np

y = np.array([10.0, 12.0, 15.0])
y_pred = np.array([11.0, 12.0, 13.0])
residus = y - y_pred  # observé moins prédit
print(residus)
```

## Pièges courants

- Ne regarder que le score global : une courbe oubliée se voit dans le graphique des résidus, pas dans une moyenne.
- Inverser la soustraction sans le dire : la convention est observé moins prédit, sinon le signe se lit à l'envers.

## À retenir

- Résidu = observé moins prédit.
- Un motif visible signale un modèle incomplet.
