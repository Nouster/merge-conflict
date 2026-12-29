---
mot: AUTOGRAD
titre: "Autograd"
niveau: 3
voir_aussi: [BACKPROP, TENSOR]
docs:
  - titre: "PyTorch – torch.autograd"
    url: https://pytorch.org/docs/stable/autograd.html
defis:
  - affirmation: "Autograd calcule les gradients à partir des opérations exécutées."
    reponse: vrai
    explication: "Il enregistre un graphe."
    phrase: "Autograd **enregistre les opérations exécutées sur les tenseurs, puis en déduit les gradients automatiquement**."
  - affirmation: "PyTorch remet les gradients à zéro après chaque backward."
    reponse: faux
    explication: "Ils s'accumulent."
    phrase: "Oublier que les gradients s'accumulent : appelez `zero_grad()` à chaque itération, sauf accumulation voulue."
---

## Définition

Autograd **enregistre les opérations exécutées sur les tenseurs, puis en déduit les gradients automatiquement**. Vous écrivez le calcul direct ; le calcul inverse est fourni.

## Analogie

Un petit Poucet : il note chaque pas à l'aller pour refaire le chemin à l'envers.

## En pratique

```python
import torch

w = torch.tensor(3.0, requires_grad=True)
perte = (w * 2 - 4) ** 2
(g,) = torch.autograd.grad(perte, w)
print(g)  # 2 * (6 - 4) * 2 = 8
```

## Pièges courants

- Oublier que les gradients s'accumulent : appelez `zero_grad()` à chaque itération, sauf accumulation voulue.
- Évaluer en gardant le graphe : la mémoire gonfle, entourez l'inférence de `torch.no_grad()`.

## À retenir

- Calcul direct écrit, gradients déduits.
- Couper le suivi en inférence.
