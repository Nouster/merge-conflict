---
mot: UNFREEZE
titre: "Dégel (unfreeze)"
niveau: 3
voir_aussi: [HEAD, PEFT, SFT]
docs:
  - titre: "PyTorch – Transfer learning tutorial"
    url: https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html
  - titre: "Keras – Transfer learning"
    url: https://keras.io/guides/transfer_learning/
defis:
  - affirmation: "Dégeler une couche autorise de nouveau la mise à jour de ses poids."
    reponse: vrai
    explication: "Elle recommence à apprendre."
    phrase: "Dégeler, c'est **réautoriser l'apprentissage de couches jusque-là figées**."
  - affirmation: "Après un dégel, l'optimiseur met à jour les poids même sans les avoir reçus."
    reponse: faux
    explication: "Il ignore ce qu'on ne lui a pas donné."
    phrase: "Dégeler sans donner les poids à l'optimiseur : les ajouter avec `add_param_group`."
---

## Définition

Dégeler, c'est **réautoriser l'apprentissage de couches jusque-là figées**. En transfert, on entraîne d'abord la tête, puis on dégèle avec un petit taux.

## Analogie

Rouvrir un chapitre déjà validé d'un manuscrit, pour de petites retouches.

## En pratique

```python
import torch
import torch.nn as nn

corps, tete = nn.Linear(8, 8), nn.Linear(8, 2)
corps.requires_grad_(False)
opt = torch.optim.Adam(tete.parameters(), lr=1e-3)

corps.requires_grad_(True)   # dégel
opt.add_param_group({"params": corps.parameters(), "lr": 1e-5})
```

## Pièges courants

- Dégeler sans donner les poids à l'optimiseur : les ajouter avec `add_param_group`.
- Dégeler avec un taux élevé : le baisser pour préserver le pré-entraînement.

## À retenir

- D'abord la tête, puis le corps.
- Petit taux après le dégel.
