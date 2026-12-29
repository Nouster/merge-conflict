---
mot: FLATTEN
titre: Flatten (mise à plat)
niveau: 3
voir_aussi: [SQUEEZE, RESHAPE, CONV]
docs:
  - titre: NumPy – ndarray.flatten
    url: https://numpy.org/doc/stable/reference/generated/numpy.ndarray.flatten.html
defis:
  - affirmation: "`ndarray.flatten` renvoie toujours une copie."
    reponse: vrai
    explication: "Contrairement à `ravel`."
    phrase: "`flatten` copie, `ravel` évite la copie quand c'est possible."
  - affirmation: "`nn.Flatten` aplatit par défaut aussi la dimension du batch."
    reponse: faux
    explication: "Il commence à la dimension 1."
    phrase: "`nn.Flatten` commence à la dimension 1 et préserve le batch."
---

## Définition

Aplatir, c'est **transformer un tableau à plusieurs dimensions en une seule suite de valeurs**, sans en perdre. Dans un réseau, on l'utilise entre les convolutions et les couches denses.

## Analogie

Défaire les rangées d'une salle de cinéma pour mettre tous les spectateurs en une file.

## En pratique

```python
import numpy as np

image = np.arange(6).reshape(2, 3)
plat = image.flatten()          # copie 1D
plat[0] = 99
print(image[0, 0], plat.shape)  # 0 (6,)

batch = np.zeros((8, 4, 5))
print(batch.reshape(len(batch), -1).shape)  # (8, 20)
```

## Pièges courants

- Aplatir tout le batch d'un coup avant une couche dense : les exemples se mélangent, garder la première dimension.
- Modifier le résultat de `flatten` en croyant changer l'original : c'est une copie, écrire dans le tableau source.

## À retenir

- `flatten` copie, `ravel` évite la copie quand c'est possible.
- `nn.Flatten` commence à la dimension 1 et préserve le batch.
