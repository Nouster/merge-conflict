---
mot: ATTRIBUTE
titre: "Attribut"
niveau: 2
voir_aussi: [ONEHOT, DUPLICATE]
docs:
  - titre: "Google – Machine Learning Glossary"
    url: https://developers.google.com/machine-learning/glossary
defis:
  - affirmation: "La cible à prédire est une colonne, donc un attribut."
    reponse: vrai
    explication: "Elle décrit aussi chaque individu."
    phrase: "la cible est aussi un attribut, mais pas une entrée"
  - affirmation: "Toute colonne disponible doit servir d'entrée au modèle."
    reponse: faux
    explication: "Certaines nuisent."
    phrase: "Tous les attributs ne sont pas de bonnes entrées."
---

## Définition

En analyse de données, un attribut est **une caractéristique mesurée sur chaque individu**, c'est-à-dire une colonne. Il devient feature quand on s'en sert pour prédire ; la cible est aussi un attribut, mais pas une entrée.

## Analogie

Les rubriques d'une carte d'identité : chaque personne les remplit avec ses propres valeurs.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"client_id": [1, 2], "age": [31, 47], "resilie": [0, 1]})
X = df.drop(columns=["client_id", "resilie"])  # attributs utilisés en entrée
y = df["resilie"]                              # attribut à prédire
print(list(X.columns))
```

## Pièges courants

- Donner toutes les colonnes au modèle : écarter les identifiants, qu'il apprendrait par cœur.
- Laisser la cible parmi les entrées : la retirer de X avant l'entraînement.

## À retenir

- Une colonne décrivant les individus.
- Tous les attributs ne sont pas de bonnes entrées.
