---
mot: ONEHOT
titre: "Encodage one-hot"
niveau: 2
voir_aussi: [TOKEN, ATTRIBUTE]
docs:
  - titre: "scikit-learn – OneHotEncoder"
    url: https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.OneHotEncoder.html
defis:
  - affirmation: "L'encodage one-hot n'impose aucun ordre aux catégories."
    reponse: vrai
    explication: "Chaque catégorie a sa propre colonne."
    phrase: "il n'invente aucun ordre entre les valeurs"
  - affirmation: "L'encodage one-hot garde une seule colonne numérique par variable."
    reponse: faux
    explication: "Il en crée une par catégorie."
    phrase: "une colonne 0/1 par catégorie, avec un seul 1 par ligne"
---

## Définition

L'encodage one-hot transforme une variable catégorielle en **une colonne 0/1 par catégorie, avec un seul 1 par ligne**. Contrairement à un codage ordinal (rouge = 1, vert = 2), il n'invente aucun ordre entre les valeurs.

## Analogie

Un tableau de présence : une case par couleur, et une seule cochée pour chaque objet.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"couleur": ["rouge", "vert", "rouge"]})
encode = pd.get_dummies(df, columns=["couleur"], dtype=int)  # une colonne par couleur
print(encode)
```

## Pièges courants

- Numéroter des catégories sans ordre pour un modèle linéaire : créer des colonnes 0/1.
- Encoder train et test séparément : ajuster l'encodeur sur le train, puis l'appliquer au test.

## À retenir

- Une colonne par catégorie.
- Beaucoup de catégories donnent un tableau très large et creux.
