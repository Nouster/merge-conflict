---
mot: LOADER
titre: "Loader (chargeur de données)"
niveau: 3
voir_aussi: [CORPUS, SHARD, RAG]
docs:
  - titre: "PyTorch – torch.utils.data"
    url: https://pytorch.org/docs/stable/data.html
defis:
  - affirmation: "Un DataLoader sert les données par lots."
    reponse: vrai
    explication: "C'est son rôle principal."
    phrase: "Un loader **va chercher les données à la source et les sert dans un format prêt à l'emploi**, par lots pour l'entraînement ou par documents pour un RAG."
  - affirmation: "Un DataLoader mélange les données à chaque époque par défaut."
    reponse: faux
    explication: "shuffle vaut False par défaut."
    phrase: "Supposer un mélange automatique : `shuffle` vaut `False` par défaut, activez-le pour l'entraînement."
---

## Définition

Un loader **va chercher les données à la source et les sert dans un format prêt à l'emploi**, par lots pour l'entraînement ou par documents pour un RAG. Le reste du code n'a plus à connaître les fichiers.

## Analogie

Le commis de cuisine qui apporte les ingrédients par plateaux, pendant que le chef travaille.

## En pratique

```python
import torch
from torch.utils.data import DataLoader, TensorDataset

donnees = TensorDataset(torch.arange(10))
chargeur = DataLoader(donnees, batch_size=4, shuffle=True)

for (lot,) in chargeur:
    print(lot)  # le dernier lot est plus petit
```

## Pièges courants

- Supposer un mélange automatique : `shuffle` vaut `False` par défaut, activez-le pour l'entraînement.
- Laisser le GPU attendre : mesurez le temps de chargement et augmentez `num_workers` si c'est lui qui bloque.

## À retenir

- Source en entrée, lots ou documents en sortie.
- Le chargement peut être le goulet.
