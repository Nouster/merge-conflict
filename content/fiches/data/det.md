---
mot: DET
titre: "Courbe DET"
niveau: 1
voir_aussi: [EER, FNR, FPR]
docs:
  - titre: "scikit-learn – det_curve"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.det_curve.html
defis:
  - affirmation: "Sur une courbe DET, le meilleur coin est en bas à gauche."
    reponse: vrai
    explication: "Les deux erreurs y sont faibles."
    phrase: "Plus près du bas à gauche, mieux c'est."
  - affirmation: "Une courbe DET se lit comme une ROC, vers le haut."
    reponse: faux
    explication: "Elle trace des erreurs, à minimiser."
    phrase: "La lire comme une courbe ROC : ici les deux axes sont des erreurs, le meilleur coin est en bas à gauche."
---

## Définition

La **courbe DET trace le taux de faux négatifs en fonction du taux de faux positifs quand le seuil varie**. Elle montre le compromis entre les deux types d'erreurs.

## Analogie

Régler un portique : plus sensible, il rate moins d'objets mais sonne davantage pour rien.

## En pratique

```python
from sklearn.metrics import det_curve

reel = [0, 0, 1, 1]
scores = [0.1, 0.4, 0.35, 0.8]
fpr, fnr, seuils = det_curve(reel, scores)  # deux taux d'erreur par seuil
print(fpr, fnr)
```

## Pièges courants

- La lire comme une courbe ROC : ici les deux axes sont des erreurs, le meilleur coin est en bas à gauche.
- Oublier que les axes affichés sont déformés : les écarts visuels ne se lisent pas comme des pourcentages réguliers.

## À retenir

- Deux taux d'erreur, un point par seuil.
- Plus près du bas à gauche, mieux c'est.
