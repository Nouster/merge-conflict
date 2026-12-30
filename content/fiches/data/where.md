---
mot: WHERE
titre: "where (condition de filtre)"
niveau: 3
voir_aussi: [MASK, ISIN]
docs:
  - titre: "NumPy – where"
    url: https://numpy.org/doc/stable/reference/generated/numpy.where.html
defis:
  - affirmation: "np.where choisit élément par élément entre deux valeurs."
    reponse: vrai
    explication: "La condition décide."
    phrase: "Avec trois arguments, `np.where` **choisit élément par élément entre deux valeurs selon une condition**."
  - affirmation: "La méthode where de pandas remplace les valeurs où la condition est vraie."
    reponse: faux
    explication: "Elle remplace là où elle est fausse."
    phrase: "Lire `where` de pandas à l'envers : il garde les valeurs où la condition est vraie et remplace les autres, `mask` fait l'inverse."
---

## Définition

Le mot-clé ou la fonction `where` **ne retient que ce qui satisfait une condition**, en SQL comme dans un filtre de métadonnées vectoriel. Avec trois arguments, `np.where` **choisit élément par élément entre deux valeurs selon une condition**.

## Analogie

Un aiguillage : chaque wagon part à gauche ou à droite selon son étiquette.

## En pratique

```python
import numpy as np
import pandas as pd

p = np.array([0.2, 0.9, 0.6])
print(np.where(p > 0.5, 1, 0))  # [0 1 1]

s = pd.Series(p)
print(s.where(s > 0.5, 0.0).tolist())  # garde si vrai
```

## Pièges courants

- Lire `where` de pandas à l'envers : il garde les valeurs où la condition est vraie et remplace les autres, `mask` fait l'inverse.
- Croire que `np.where` évite de calculer une branche : les deux sont évaluées avant le choix, protégez la division par zéro autrement.

## À retenir

- Condition, valeur si vrai, valeur si faux.
- En RAG, filtrer par métadonnées resserre la recherche.
