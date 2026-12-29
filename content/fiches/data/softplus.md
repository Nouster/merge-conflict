---
mot: SOFTPLUS
titre: "Softplus"
niveau: 3
voir_aussi: [TEMPERATURE, EYE]
docs:
  - titre: "PyTorch – Softplus"
    url: https://docs.pytorch.org/docs/stable/generated/torch.nn.Softplus.html
defis:
  - affirmation: "Softplus calcule `log(1 + exp(x))` et ne renvoie que des valeurs positives."
    reponse: vrai
    explication: "Utile pour une variance."
    phrase: "Softplus est **une version lisse de ReLU, toujours positive : `log(1 + exp(x))`**."
  - affirmation: "Coder soi-même `log(1 + exp(x))` est aussi sûr que la version intégrée."
    reponse: faux
    explication: "La version naïve déborde."
    phrase: "Coder `log(1 + exp(x))` à la main : la version intégrée évite le débordement."
---

## Définition

Softplus est **une version lisse de ReLU, toujours positive : `log(1 + exp(x))`**. On l'emploie pour contraindre une sortie à être positive.

## Analogie

Une rampe arrondie là où ReLU a un angle vif.

## En pratique

```python
import torch
import torch.nn.functional as F

x = torch.tensor([-5.0, 0.0, 5.0])
print(F.softplus(x))       # positif partout, 0.693 en 0

brut = torch.tensor(-3.0)
sigma = F.softplus(brut) + 1e-6  # écart-type strictement positif
```

## Pièges courants

- Coder `log(1 + exp(x))` à la main : la version intégrée évite le débordement.
- Croire la sortie toujours strictement positive en machine : ajouter un petit epsilon.

## À retenir

- ReLU arrondie.
- Sortie positive.
