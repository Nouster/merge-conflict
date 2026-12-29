---
mot: BROADCAST
titre: "Broadcasting"
niveau: 3
voir_aussi: [SHAPE, RESHAPE, MATMUL]
docs:
  - titre: "NumPy – Broadcasting"
    url: https://numpy.org/doc/stable/user/basics.broadcasting.html
defis:
  - affirmation: "Des formes `(3,)` et `(4,)` sont incompatibles pour une addition."
    reponse: vrai
    explication: "3 et 4 diffèrent et aucun ne vaut 1."
    phrase: "Compatibles si les tailles sont égales ou si l'une vaut 1."
  - affirmation: "Des formes incohérentes avec l'intention déclenchent toujours une erreur."
    reponse: faux
    explication: "Certaines se combinent sans message."
    phrase: "Soustraire des formes `(n,)` et `(n, 1)` : aligner les formes, sinon on obtient une matrice `(n, n)`."
---

## Définition

Le **broadcasting** permet d'opérer sur des tableaux de formes différentes en **étirant virtuellement les dimensions de taille 1**. Les formes se comparent en partant de la dernière.

## Analogie

Un tampon unique appliqué à chaque ligne d'une pile : pas besoin d'en fabriquer un par ligne.

## En pratique

```python
import numpy as np

a = np.ones((3, 1))
b = np.ones(4)
print((a + b).shape)        # (3, 4) : les deux sont étirés

y_vrai = np.zeros(5)        # (5,)
y_pred = np.zeros((5, 1))   # (5, 1)
print((y_vrai - y_pred).shape)  # (5, 5) : erreur silencieuse
```

## Pièges courants

- Soustraire des formes `(n,)` et `(n, 1)` : aligner les formes, sinon on obtient une matrice `(n, n)`.
- Croire que les données sont copiées à l'étirement : NumPy parcourt les mêmes valeurs.

## À retenir

- Compatibles si les tailles sont égales ou si l'une vaut 1.
- La comparaison part de la droite.
- Vérifier les formes avant une perte.
