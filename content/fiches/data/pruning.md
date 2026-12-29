---
mot: PRUNING
titre: "Pruning (élagage)"
niveau: 3
voir_aussi: [PEFT, MOMENTUM, GRU]
docs:
  - titre: "PyTorch – torch.nn.utils.prune"
    url: https://docs.pytorch.org/docs/stable/generated/torch.nn.utils.prune.l1_unstructured.html
  - titre: "Optuna – Pruners"
    url: https://optuna.readthedocs.io/en/stable/reference/pruners.html
defis:
  - affirmation: "Élaguer, c'est supprimer ce qui contribue peu : des poids d'un réseau ou des essais peu prometteurs."
    reponse: vrai
    explication: "On garde l'essentiel."
    phrase: "Le pruning consiste à **couper ce qui apporte peu : poids d'un réseau, branches d'un arbre ou essais d'une recherche**."
  - affirmation: "Masquer des poids réduit à lui seul la taille du fichier."
    reponse: faux
    explication: "Les zéros restent stockés."
    phrase: "Croire le modèle plus petit sur disque après masquage : utiliser un format creux ou retirer des neurones."
---

## Définition

Le pruning consiste à **couper ce qui apporte peu : poids d'un réseau, branches d'un arbre ou essais d'une recherche**. On économise mémoire ou temps.

## Analogie

Tailler un rosier : retirer les tiges faibles pour concentrer la sève.

## En pratique

```python
import torch.nn as nn
from torch.nn.utils import prune

couche = nn.Linear(10, 10)
prune.l1_unstructured(couche, name="weight", amount=0.3)  # 30 % à zéro
print((couche.weight == 0).sum().item())  # 30
```

## Pièges courants

- Croire le modèle plus petit sur disque après masquage : utiliser un format creux ou retirer des neurones.
- Élaguer sans réévaluer : mesurer le score et réentraîner si besoin.

## À retenir

- Retirer le peu utile.
- Toujours mesurer après.
