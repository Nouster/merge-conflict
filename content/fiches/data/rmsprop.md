---
mot: RMSPROP
titre: "RMSProp"
niveau: 3
voir_aussi: [MOMENTUM, SGD, BACKPROP]
docs:
  - titre: "PyTorch – RMSprop"
    url: https://docs.pytorch.org/docs/stable/generated/torch.optim.RMSprop.html
defis:
  - affirmation: "RMSProp adapte le pas de chaque paramètre selon ses gradients récents."
    reponse: vrai
    explication: "Il divise par la racine de la moyenne mobile des carrés."
    phrase: "Chaque paramètre voit son pas divisé par la racine d'une moyenne mobile de ses gradients au carré."
  - affirmation: "RMSProp rend inutile le choix du taux d'apprentissage."
    reponse: faux
    explication: "Le taux de base reste un réglage décisif."
    phrase: "Croire le taux d'apprentissage automatique : le pas de base reste à régler, testez plusieurs valeurs."
---

## Définition

**RMSProp** est un **optimiseur à pas adaptatif**. Chaque paramètre voit son pas divisé par la racine d'une moyenne mobile de ses gradients au carré.

## Analogie

Un randonneur qui raccourcit le pas sur terrain raide et l'allonge sur le plat.

## En pratique

```python
import torch

w = torch.zeros(2, requires_grad=True)
opt = torch.optim.RMSprop([w], lr=1e-2, alpha=0.99)  # alpha : mémoire
loss = ((w - 1) ** 2).sum()
loss.backward()
opt.step()
```

## Pièges courants

- Croire le taux d'apprentissage automatique : le pas de base reste à régler, testez plusieurs valeurs.
- Oublier zero_grad : les gradients s'accumulent, remettez-les à zéro à chaque itération.

## À retenir

- Pas adapté par paramètre.
- Moyenne mobile des carrés.
