---
mot: HINGE
titre: "Hinge loss"
niveau: 1
voir_aussi: [SVM, SVC, LOGLOSS]
docs:
  - titre: "scikit-learn – hinge_loss"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.hinge_loss.html
defis:
  - affirmation: "Un point bien classé et hors de la marge ne coûte rien."
    reponse: vrai
    explication: "La perte ne vise que les points mal classés ou trop proches."
    phrase: "Au-delà de la marge, la perte est nulle."
  - affirmation: "Dès qu'un point est bien classé, sa hinge loss est nulle."
    reponse: faux
    explication: "Il doit aussi respecter la marge."
    phrase: "Croire que bien classer suffit à annuler la perte : un point dans la marge est encore pénalisé."
---

## Définition

La **hinge loss pénalise les exemples mal classés ou trop proches de la frontière**. Elle est nulle dès que la marge est respectée, ce qui pousse un SVM à l'élargir.

## Analogie

Une ligne de sécurité sur un quai : derrière elle, aucune remarque ; au-delà, le rappel à l'ordre grandit avec l'écart.

## En pratique

```python
def hinge(y, score):  # y vaut -1 ou +1
    return max(0, 1 - y * score)

print(hinge(1, 2.0), hinge(1, 0.3), hinge(1, -1.0))  # nulle, petite, grande
```

## Pièges courants

- Utiliser des classes 0 et 1 dans la formule : elle attend -1 et +1.
- Croire que bien classer suffit à annuler la perte : un point dans la marge est encore pénalisé.

## À retenir

- Un point dans la marge est pénalisé.
- Au-delà de la marge, la perte est nulle.
