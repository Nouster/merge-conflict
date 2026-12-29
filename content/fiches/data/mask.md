---
mot: MASK
titre: "Masque"
niveau: 3
voir_aussi: [ATTENTION, TOKENIZER, SYSTEM]
docs:
  - titre: "PyTorch – Tensor.masked_fill"
    url: https://docs.pytorch.org/docs/stable/generated/torch.Tensor.masked_fill.html
defis:
  - affirmation: "Un masque causal empêche une position de regarder les suivantes."
    reponse: vrai
    explication: "Les scores futurs sont mis à moins l'infini avant le softmax."
    phrase: "Le masque causal cache à chaque position les positions qui la suivent."
  - affirmation: "Le padding est ignoré automatiquement par tout réseau."
    reponse: faux
    explication: "Il faut le signaler avec un masque."
    phrase: "Oublier de masquer le padding : le modèle le lit comme du texte, transmettez l'attention_mask."
---

## Définition

Un **masque** est **un tableau de vrai ou faux qui désigne les éléments à ignorer ou à modifier**. Le masque causal cache à chaque position les positions qui la suivent.

## Analogie

La feuille qui cache les réponses pendant que l'on révise.

## En pratique

```python
import torch

scores = torch.zeros(3, 3)
tri = torch.tril(torch.ones(3, 3))
scores = scores.masked_fill(tri == 0, float("-inf"))  # futur caché
print(scores.softmax(dim=-1))
```

## Pièges courants

- Oublier de masquer le padding : le modèle le lit comme du texte, transmettez l'attention_mask.
- Inverser la convention vrai/faux : vérifiez la documentation de chaque API avant de brancher.

## À retenir

- Cacher avant le softmax.
- La convention varie selon l'API.
