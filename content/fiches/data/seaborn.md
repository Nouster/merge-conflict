---
mot: SEABORN
titre: "Seaborn"
niveau: 2
voir_aussi: [PYPLOT, BARPLOT]
docs:
  - titre: "seaborn – An introduction"
    url: https://seaborn.pydata.org/tutorial/introduction.html
defis:
  - affirmation: "Seaborn s'appuie sur Matplotlib."
    reponse: vrai
    explication: "Les figures produites sont des figures Matplotlib."
    phrase: "Seaborn est une bibliothèque de **graphiques statistiques construite au-dessus de Matplotlib**."
  - affirmation: "Avec Seaborn, les réglages de Matplotlib deviennent inaccessibles."
    reponse: faux
    explication: "On continue d'agir sur les axes et la figure."
    phrase: "Croire que Seaborn remplace Matplotlib : il s'appuie dessus, et les réglages fins passent par les objets Matplotlib."
---

## Définition

Seaborn est une bibliothèque de **graphiques statistiques construite au-dessus de Matplotlib**. On lui donne un DataFrame et des noms de colonnes : elle regroupe, agrège et colore elle-même.

## Analogie

Un traiteur installé dans votre cuisine : mêmes fourneaux, mais des recettes déjà prêtes.

## En pratique

```python
import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

df = pd.DataFrame({"equipe": ["a", "a", "b", "b"], "delai": [3, 5, 8, 6]})
sns.boxplot(data=df, x="equipe", y="delai")  # colonnes par leur nom
plt.title("Délais par équipe")  # Matplotlib reste disponible
plt.show()
```

## Pièges courants

- Croire que Seaborn remplace Matplotlib : il s'appuie dessus, et les réglages fins passent par les objets Matplotlib.
- Lire une barre comme une valeur brute : vérifier l'agrégat calculé, souvent une moyenne.

## À retenir

- Surcouche statistique de Matplotlib.
- DataFrame et noms de colonnes en entrée.
