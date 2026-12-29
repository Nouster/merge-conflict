---
mot: ZEROS
titre: Zeros (tableau initialisé à zéro)
niveau: 3
voir_aussi: [ARANGE, NDIM]
docs:
  - titre: NumPy – numpy.zeros
    url: https://numpy.org/doc/stable/reference/generated/numpy.zeros.html
defis:
  - affirmation: "Le type par défaut d'un tableau créé par `np.zeros` est un flottant."
    reponse: vrai
    explication: "C'est `float64`."
    phrase: "Sans `dtype`, le résultat est en `float64`."
  - affirmation: "`np.empty` garantit un tableau rempli de zéros."
    reponse: faux
    explication: "Il n'initialise rien."
    phrase: "Utiliser `np.empty` en espérant des zéros : son contenu est quelconque, préférer `np.zeros` pour un accumulateur."
---

## Définition

`zeros` crée un tableau **de forme et de type choisis, entièrement rempli de zéros**. C'est le point de départ d'un accumulateur ou d'un masque. La variante `zeros_like` copie la forme et le type d'un modèle.

## Analogie

Un tableau blanc effacé avant de compter les points : on sait d'où l'on part.

## En pratique

```python
import numpy as np

total = np.zeros((2, 3))          # accumulateur en float64
for lot in [np.ones((2, 3)), np.full((2, 3), 2.0)]:
    total += lot
compteurs = np.zeros_like(total, dtype=np.int64)
print(total, compteurs.dtype)
```

## Pièges courants

- Utiliser `np.empty` en espérant des zéros : son contenu est quelconque, préférer `np.zeros` pour un accumulateur.
- Ajouter des flottants en place dans des zéros entiers : NumPy lève une erreur de conversion, fixer le bon `dtype` dès la création.

## À retenir

- Sans `dtype`, le résultat est en `float64`.
- `zeros_like` reprend forme et type d'un tableau existant.
