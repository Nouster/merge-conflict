---
mot: EVAL
titre: "Mode évaluation (eval)"
niveau: 3
voir_aussi: [INFERENCE, AUTOGRAD, DEPLOY]
docs:
  - titre: "PyTorch – torch.nn.Module"
    url: https://pytorch.org/docs/stable/generated/torch.nn.Module.html
defis:
  - affirmation: "`eval()` change le résultat de certaines couches."
    reponse: vrai
    explication: "Le dropout et la normalisation par lot se comportent autrement."
    phrase: "`eval()` change le comportement de certaines couches."
  - affirmation: "`model.eval()` suffit à désactiver le calcul des gradients."
    reponse: faux
    explication: "Il faut un contexte comme `no_grad`."
    phrase: "Croire que `eval()` coupe les gradients : ajouter `torch.no_grad()` ou `torch.inference_mode()`."
---

## Définition

`model.eval()` **bascule un réseau en mode évaluation** : le dropout se désactive et la normalisation par lot utilise ses statistiques apprises. Il ne coupe pas le calcul des gradients.

## Analogie

Un musicien passe de la répétition au concert : plus d'exercices aléatoires, il joue la version fixée.

## En pratique

```python
import torch
from torch import nn

model = nn.Sequential(nn.Linear(4, 4), nn.Dropout(0.5))
x = torch.ones(1, 4)

model.eval()                 # dropout désactivé
with torch.no_grad():        # pas de graphe de gradients
    a, b = model(x), model(x)
print(torch.equal(a, b))     # True
```

## Pièges courants

- Croire que `eval()` coupe les gradients : ajouter `torch.no_grad()` ou `torch.inference_mode()`.
- Oublier de revenir en entraînement après la validation : appeler `model.train()` avant de reprendre.

## À retenir

- `eval()` change le comportement de certaines couches.
- `no_grad()` économise la mémoire, c'est un autre réglage.
- `train()` fait le chemin inverse.
