---
mot: FILL
titre: "fillna"
niveau: 2
voir_aussi: [COERCE, MICE]
docs:
  - titre: "pandas – DataFrame.fillna"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.fillna.html
defis:
  - affirmation: "Par défaut, `fillna` renvoie un nouvel objet."
    reponse: vrai
    explication: "L'original reste inchangé."
    phrase: "Appeler `fillna` sans réaffecter : la série d'origine reste inchangée ; écrire `s = s.fillna(0)`."
  - affirmation: "Mettre zéro dans les trous est toujours sans conséquence."
    reponse: faux
    explication: "Zéro est lu comme une mesure."
    phrase: "Remplacer par zéro sans réfléchir : un zéro est une mesure ; choisir une valeur qui a du sens."
---

## Définition

**Fill**, c'est **remplacer les valeurs manquantes par une valeur choisie** (`fillna`). `dropna` retire au contraire les lignes ou colonnes incomplètes.

## Analogie

Écrire « non renseigné » dans une case vide plutôt que jeter tout le formulaire.

## En pratique

```python
import pandas as pd

s = pd.Series([10.0, None, 14.0])
print(s.fillna(s.median()))  # trou remplacé
print(s.dropna())            # trou supprimé
```

## Pièges courants

- Remplacer par zéro sans réfléchir : un zéro est une mesure ; choisir une valeur qui a du sens.
- Appeler `fillna` sans réaffecter : la série d'origine reste inchangée ; écrire `s = s.fillna(0)`.

## À retenir

- Remplacer au lieu de supprimer.
- Garder trace des trous.
