---
mot: EXTRACTION
titre: "Extraction de variables"
niveau: 2
voir_aussi: [NGRAM, PCA, CYCLICAL]
docs:
  - titre: "scikit-learn – Feature extraction"
    url: https://scikit-learn.org/stable/modules/feature_extraction.html
defis:
  - affirmation: "La sélection de variables, seule, ne crée rien de nouveau."
    reponse: vrai
    explication: "Elle garde une partie de l'existant."
    phrase: "La sélection, elle, se contente de garder une partie des variables existantes."
  - affirmation: "On peut ajuster un extracteur sur les données de test."
    reponse: faux
    explication: "Cela crée une fuite d'information."
    phrase: "Ajuster l'extracteur sur tout le jeu : faire `fit` sur l'entraînement seulement."
---

## Définition

L'**extraction** de variables **transforme des données brutes en nouvelles variables exploitables**. La sélection, elle, se contente de garder une partie des variables existantes.

## Analogie

Presser des oranges : on obtient un jus, pas un choix des plus belles oranges.

## En pratique

```python
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer

X = TfidfVectorizer().fit_transform(["bon film", "film lent"])  # texte vers nombres
dates = pd.to_datetime(pd.Series(["2026-03-14"]))
jour = dates.dt.dayofweek   # nouvelle variable
```

## Pièges courants

- Ajuster l'extracteur sur tout le jeu : faire `fit` sur l'entraînement seulement.
- Confondre avec la sélection : l'une crée des variables, l'autre en retient.

## À retenir

- Du brut vers des nombres utiles.
- À intégrer dans un pipeline.
