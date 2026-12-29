---
mot: OVERSAMPLE
titre: "Suréchantillonnage"
niveau: 2
voir_aussi: [SAMPLE, TRAINING]
docs:
  - titre: "imbalanced-learn – Over-sampling"
    url: https://imbalanced-learn.org/stable/over_sampling.html
defis:
  - affirmation: "Le rééquilibrage se fait sur l'entraînement seulement."
    reponse: vrai
    explication: "Le test doit rester intact."
    phrase: "Dupliquer avant de découper : des copies passent dans le test ; rééquilibrer l'entraînement seul."
  - affirmation: "Des copies d'exemples rares apportent une information nouvelle."
    reponse: faux
    explication: "Elles ne changent que les poids."
    phrase: "Croire que des copies apportent de l'information : elles changent seulement les poids relatifs."
---

## Définition

**Oversample**, c'est **ajouter des exemples de la classe rare**, par copie ou synthèse, pour équilibrer l'apprentissage. Le sous-échantillonnage retire au contraire des exemples de la classe majoritaire.

## Analogie

Faire répéter plus souvent à un élève la leçon qui n'apparaît qu'une fois dans le manuel.

## En pratique

```python
import numpy as np
from sklearn.utils import resample

rares = np.array([[1.0], [1.2], [0.9]])
plus = resample(rares, replace=True, n_samples=12,  # tirage avec remise
                random_state=0)
print(plus.shape)
```

## Pièges courants

- Dupliquer avant de découper : des copies passent dans le test ; rééquilibrer l'entraînement seul.
- Croire que des copies apportent de l'information : elles changent seulement les poids relatifs.

## À retenir

- Renforce la classe rare.
- Après la découpe, jamais avant.
