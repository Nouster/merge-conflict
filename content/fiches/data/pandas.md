---
mot: PANDAS
titre: pandas
niveau: 3
voir_aussi: []
docs:
- titre: Documentation pandas
  url: https://pandas.pydata.org/docs/
defis:
- affirmation: Pour modifier des cellules d'un DataFrame, on utilise loc.
  reponse: vrai
  explication: Raisonner par colonnes.
  phrase: Raisonner par colonnes
- affirmation: Parcourir un DataFrame ligne par ligne est la méthode la plus rapide.
  reponse: faux
  explication: Les opérations sur colonnes entières sont bien plus rapides.
  phrase: 'Boucler ligne par ligne : les opérations sur colonnes entières sont bien plus rapides.'
---

## Définition

pandas est **la bibliothèque Python des tableaux de données**. Son DataFrame permet de charger, nettoyer et agréger des données étiquetées.

## Analogie

Un tableur qu'on pilote par du code, donc rejouable.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"ville": ["Lyon", "Lyon", "Nice"],
                   "ventes": [3, 4, 5]})
# agrégation par groupe
print(df.groupby("ville")["ventes"].sum())
```

## Pièges courants

- Boucler ligne par ligne : les opérations sur colonnes entières sont bien plus rapides.
- Modifier via un double crochet chaîné : il faut passer par loc.

## À retenir

- Raisonner par colonnes
- Affecter avec loc
