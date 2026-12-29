---
mot: ATTENTION
titre: "Attention"
niveau: 3
voir_aussi: [LLM, WEIGHT]
docs:
  - titre: "PyTorch – MultiheadAttention"
    url: https://pytorch.org/docs/stable/generated/torch.nn.MultiheadAttention.html
  - titre: "Attention Is All You Need"
    url: https://arxiv.org/abs/1706.03762
defis:
  - affirmation: "L'attention calcule une moyenne pondérée des valeurs."
    reponse: vrai
    explication: "Les poids viennent des requêtes et des clés."
    phrase: "L'attention **produit pour chaque position une moyenne pondérée des valeurs, les poids dépendant de la ressemblance entre requête et clés**."
  - affirmation: "Doubler la longueur du contexte ne fait que doubler le coût de l'attention complète."
    reponse: faux
    explication: "Chaque token regarde tous les autres."
    phrase: "Sous-estimer les longs contextes : l'attention complète compare chaque token à tous les autres, son coût croît avec le carré de la longueur."
---

## Définition

L'attention **produit pour chaque position une moyenne pondérée des valeurs, les poids dépendant de la ressemblance entre requête et clés**. Chaque mot peut ainsi aller chercher le contexte qui l'éclaire, même loin dans la phrase.

## Analogie

Dans une réunion, vous écoutez chacun avec une attention proportionnelle à son lien avec votre question.

## En pratique

```python
import numpy as np

q = np.array([1.0, 0.0])
cles = np.array([[1.0, 0.0], [0.0, 1.0], [0.7, 0.7]])
valeurs = np.array([10.0, 20.0, 30.0])

scores = cles @ q / np.sqrt(len(q))
poids = np.exp(scores) / np.exp(scores).sum()  # softmax
print(poids.round(2), poids @ valeurs)
```

## Pièges courants

- Sous-estimer les longs contextes : l'attention complète compare chaque token à tous les autres, son coût croît avec le carré de la longueur.
- Oublier le masque en génération : sans masque causal, un token voit le futur et la loss d'entraînement ment.

## À retenir

- Requêtes, clés, valeurs.
- Poids = softmax des similarités.
- Coût quadratique en la longueur.
