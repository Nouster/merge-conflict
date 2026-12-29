---
mot: SPARSITY
titre: "Sparsity (parcimonie des poids)"
niveau: 3
voir_aussi: [PRUNING, QUANTIZE, LASSO]
docs:
  - titre: "SciPy – Sparse arrays"
    url: https://docs.scipy.org/doc/scipy/reference/sparse.html
defis:
  - affirmation: "Une matrice à moitié pleine ou plus ne profite guère d'un format creux."
    reponse: vrai
    explication: "Les index coûtent autant que les valeurs."
    phrase: "Convertir en format creux une matrice pleine : les index alourdissent alors la mémoire."
  - affirmation: "Mettre des poids à zéro accélère toujours l'inférence."
    reponse: faux
    explication: "Il faut un matériel ou une bibliothèque qui saute les zéros."
    phrase: "Le gain dépend du format et du matériel."
---

## Définition

La **sparsity** est **la proportion de zéros dans une matrice ou dans les poids d'un modèle**. Elle permet d'économiser de la mémoire et parfois du calcul, à condition d'utiliser un format adapté.

## Analogie

Un parking presque vide : noter les quelques places occupées est plus court que décrire chaque place.

## En pratique

```python
import numpy as np
from scipy import sparse

W = np.zeros((100, 100))
W[0, :10] = 1.0

X = sparse.csr_array(W)               # ne stocke que les non-zéros
sparsity = 1 - X.nnz / np.prod(X.shape)
print(sparsity)                       # 0.999
```

## Pièges courants

- Élaguer 90 % des poids et attendre un gain de vitesse : mesurer, car un calcul dense traite aussi les zéros.
- Convertir en format creux une matrice pleine : les index alourdissent alors la mémoire.

## À retenir

- Part de zéros, entre 0 et 1.
- Le gain dépend du format et du matériel.
- La densité est son complément.
