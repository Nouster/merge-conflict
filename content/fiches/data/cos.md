---
mot: COS
titre: "Cosinus"
niveau: 3
voir_aussi: [COSINE, EMBEDDING, VDOT]
docs:
  - titre: "NumPy – cos"
    url: https://numpy.org/doc/stable/reference/generated/numpy.cos.html
  - titre: "scikit-learn – cosine_similarity"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html
defis:
  - affirmation: "Le cosinus entre deux vecteurs ignore leur longueur."
    reponse: vrai
    explication: "Seul l'angle compte."
    phrase: "Le cosinus **mesure l'accord de direction entre deux vecteurs, sans tenir compte de leur longueur**, de -1 à 1."
  - affirmation: "La fonction np.cos calcule à elle seule la similarité de deux vecteurs."
    reponse: faux
    explication: "Elle prend un angle."
    phrase: "Donner des vecteurs à `np.cos` : la fonction attend des angles en radians, calculez le produit scalaire divisé par les normes."
---

## Définition

Le cosinus **mesure l'accord de direction entre deux vecteurs, sans tenir compte de leur longueur**, de -1 à 1. C'est la mesure courante pour comparer des embeddings ; la fonction sert aussi à encoder des positions.

## Analogie

Deux flèches : peu importe leur taille, on regarde si elles pointent du même côté.

## En pratique

```python
import numpy as np

a = np.array([1.0, 2.0])
b = np.array([10.0, 20.0])
sim = a @ b / (np.linalg.norm(a) * np.linalg.norm(b))
print(sim)  # même direction : environ 1.0
print(np.cos(np.pi))  # ici l'argument est un angle
```

## Pièges courants

- Donner des vecteurs à `np.cos` : la fonction attend des angles en radians, calculez le produit scalaire divisé par les normes.
- Fixer un seuil de similarité universel : les valeurs dépendent du modèle d'embedding, calibrez sur vos données.

## À retenir

- Direction, pas longueur.
- Vecteurs normés : le produit scalaire suffit.
