---
mot: RESIDUALS
titre: "Résidus"
niveau: 1
voir_aussi: [RESIDUAL, OUTLIER]
docs:
  - titre: "scikit-learn – PredictionErrorDisplay"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.PredictionErrorDisplay.html
defis:
  - affirmation: "Des résidus de moyenne nulle prouvent que le modèle est bon."
    reponse: faux
    explication: "Les erreurs de signes opposés se compensent."
    phrase: "Ne regarder que leur moyenne : les signes s'annulent, il faut les tracer."
  - affirmation: "Une forme visible dans les résidus signale que le modèle a manqué quelque chose."
    reponse: vrai
    explication: "Il reste une information non captée."
    phrase: "Un bon nuage de résidus ne montre aucune forme."
---

## Définition

Les **residuals** sont les **écarts entre le réel et le prédit**, un par exemple. Leur dessin révèle ce que le modèle a manqué : une courbe, un effet oublié.

## Analogie

Les miettes après la découpe : si elles dessinent une forme, la découpe a raté quelque chose.

## En pratique

```python
import numpy as np

reel = np.array([10, 20, 30])
predit = np.array([12, 19, 30])
print(reel - predit)  # réel moins prédit : [-2  1  0]
```

## Pièges courants

- Ne regarder que leur moyenne : les signes s'annulent, il faut les tracer.
- Ignorer une forme en entonnoir : l'erreur grandit avec la valeur, envisager de transformer la cible.

## À retenir

- Résidu = réel moins prédit.
- Un bon nuage de résidus ne montre aucune forme.
