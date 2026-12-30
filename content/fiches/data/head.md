---
mot: HEAD
titre: "Tête (head) et head"
niveau: 3
voir_aussi: [UNFREEZE, PEFT, SERIES]
docs:
  - titre: "Hugging Face – Fine-tuning"
    url: https://huggingface.co/docs/transformers/training
  - titre: "pandas – DataFrame.head"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.head.html
defis:
  - affirmation: "La tête d'un réseau transforme les représentations du corps en sortie de la tâche."
    reponse: vrai
    explication: "On la change quand la tâche change."
    phrase: "La tête d'un réseau est **la dernière partie, propre à la tâche, posée sur un corps réutilisable**."
  - affirmation: "Une tête neuve est déjà entraînée."
    reponse: faux
    explication: "Ses poids sont aléatoires."
    phrase: "Croire que la nouvelle tête est déjà entraînée : elle part de poids aléatoires."
---

## Définition

La tête d'un réseau est **la dernière partie, propre à la tâche, posée sur un corps réutilisable**. Ailleurs, `head` désigne le début d'un fichier ou d'une table.

## Analogie

Un robot de cuisine : le moteur reste, on change l'embout selon la recette.

## En pratique

```python
import torch.nn as nn

corps = nn.Sequential(nn.Linear(16, 32), nn.ReLU())
for p in corps.parameters():
    p.requires_grad_(False)   # corps gelé

tete = nn.Linear(32, 3)       # nouvelle tête : 3 classes
modele = nn.Sequential(corps, tete)
```

## Pièges courants

- Croire que la nouvelle tête est déjà entraînée : elle part de poids aléatoires.
- Contrôler un fichier avec ses seules premières lignes : valider aussi l'ensemble.

## À retenir

- Corps réutilisé, tête spécialisée.
- `head` en données : le début.
