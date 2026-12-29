---
mot: HOT
titre: Hot (encodage one-hot)
niveau: 3
voir_aussi: [ONEHOT, OHE, ENCODING]
docs:
  - titre: scikit-learn – OneHotEncoder
    url: https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.OneHotEncoder.html
defis:
  - affirmation: "Un vecteur one-hot ne contient qu'un seul 1."
    reponse: vrai
    explication: "Les autres cases valent 0."
    phrase: "Une seule case « chaude » par ligne."
  - affirmation: "Une catégorie inconnue est acceptée par défaut par `OneHotEncoder`."
    reponse: faux
    explication: "Le défaut est une erreur."
    phrase: "Garder le réglage par défaut en production : une catégorie inédite lève une erreur, choisir `handle_unknown=\"ignore\"`."
---

## Définition

Dans « one-hot », « hot » désigne **la seule case allumée d'un vecteur de zéros** : chaque catégorie obtient sa colonne. On évite ainsi d'inventer un ordre entre les catégories.

## Analogie

Un panneau de voyants où un seul s'allume à la fois.

## En pratique

```python
from sklearn.preprocessing import OneHotEncoder

enc = OneHotEncoder(handle_unknown="ignore", sparse_output=False)
enc.fit([["rouge"], ["vert"]])
print(enc.transform([["vert"], ["bleu"]]))  # bleu : que des 0
```

## Pièges courants

- Garder le réglage par défaut en production : une catégorie inédite lève une erreur, choisir `handle_unknown="ignore"`.
- Réajuster l'encodeur sur les données servies : les colonnes changent, sauvegarder l'encodeur entraîné.

## À retenir

- Une seule case « chaude » par ligne.
- Beaucoup de catégories signifie beaucoup de colonnes.
