---
mot: MATMUL
titre: "matmul (produit matriciel)"
niveau: 3
voir_aussi: [VDOT, TENSOR, BROADCAST]
docs:
  - titre: "PyTorch – torch.matmul"
    url: https://pytorch.org/docs/stable/generated/torch.matmul.html
defis:
  - affirmation: "Le produit d'une matrice (2, 3) par une (3, 4) a la forme (2, 4)."
    reponse: vrai
    explication: "Les dimensions internes disparaissent."
    phrase: "(n, k) par (k, m) donne (n, m)."
  - affirmation: "Entre deux tableaux NumPy, `*` calcule le produit matriciel."
    reponse: faux
    explication: "`*` agit élément par élément."
    phrase: "Confondre `*` et `@` : `*` multiplie élément par élément."
---

## Définition

`matmul` calcule le **produit matriciel**, celui de l'opérateur `@` : **lignes de gauche contre colonnes de droite**. Les dimensions internes doivent être égales, et les dimensions de lot sont diffusées.

## Analogie

Un bon de commande croisé avec une grille de prix : chaque ligne contre chaque colonne, puis on additionne.

## En pratique

```python
import numpy as np

A = np.ones((2, 3))
B = np.ones((3, 4))
print(np.matmul(A, B).shape)        # (2, 4)

lot = np.ones((8, 2, 3))            # 8 matrices
print((lot @ B).shape)              # (8, 2, 4)
```

## Pièges courants

- Confondre `*` et `@` : `*` multiplie élément par élément.
- Inverser l'ordre des matrices : le produit n'est pas commutatif.

## À retenir

- `@` appelle le produit matriciel.
- (n, k) par (k, m) donne (n, m).
- Les lots sont gérés d'un coup.
