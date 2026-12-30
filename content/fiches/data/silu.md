---
mot: SILU
titre: "SiLU"
niveau: 3
voir_aussi: [SOFTPLUS, TANH, GAMMA]
docs:
  - titre: "PyTorch – SiLU"
    url: https://docs.pytorch.org/docs/stable/generated/torch.nn.SiLU.html
defis:
  - affirmation: "SiLU multiplie l'entrée par sa sigmoïde."
    reponse: vrai
    explication: "C'est sa définition."
    phrase: "SiLU calcule x multiplié par la sigmoïde de x."
  - affirmation: "SiLU renvoie exactement zéro pour toute entrée négative."
    reponse: faux
    explication: "C'est le comportement de ReLU ; SiLU laisse de petites valeurs négatives."
    phrase: "La confondre avec ReLU : pour x négatif, la sortie est petite et négative, pas nulle."
---

## Définition

**SiLU** est une **fonction d'activation lisse** qui laisse passer un peu de signal négatif. SiLU calcule x multiplié par la sigmoïde de x.

## Analogie

Une porte à ouverture progressive plutôt qu'un interrupteur.

## En pratique

```python
import torch
import torch.nn.functional as F

x = torch.tensor([-2.0, 0.0, 1.0])
y = x * torch.sigmoid(x)                # définition
print(torch.allclose(y, F.silu(x)))     # True
```

## Pièges courants

- La confondre avec ReLU : pour x négatif, la sortie est petite et négative, pas nulle.
- Remplacer l'activation d'un modèle déjà entraîné : les poids y sont adaptés, réentraînez ou gardez l'originale.

## À retenir

- x · sigmoïde(x).
- Aussi appelée Swish.
