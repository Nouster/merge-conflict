---
mot: DEDUP
titre: "Dédoublonnage (dedup)"
niveau: 2
voir_aussi: [UNIQUENESS, CLEAN]
docs:
  - titre: "pandas – DataFrame.drop_duplicates"
    url: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.drop_duplicates.html
defis:
  - affirmation: "Le choix de l'exemplaire conservé dépend de l'ordre des lignes."
    reponse: vrai
    explication: "keep='first' ou 'last' suit l'ordre courant."
    phrase: "Garder le premier exemplaire au hasard de l'ordre : trier avant pour choisir le bon."
  - affirmation: "Deux textes qui diffèrent par la casse sont vus comme des doublons."
    reponse: faux
    explication: "La comparaison est exacte."
    phrase: "Une comparaison exacte distingue la casse et les espaces."
---

## Définition

La **dedup** (déduplication) **retire les enregistrements en double**. Il faut d'abord décider **quelles colonnes identifient une même chose** et quel exemplaire conserver.

## Analogie

Fusionner deux fiches du même contact dans un téléphone : il faut savoir que c'est bien la même personne, pas un homonyme.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"id": [7, 7, 8], "maj": [1, 2, 1]})
dernier = (df.sort_values("maj")
             .drop_duplicates(subset="id", keep="last"))  # 1 ligne par id
```

## Pièges courants

- Comparer toutes les colonnes alors qu'un horodatage diffère : préciser la clé avec `subset`.
- Garder le premier exemplaire au hasard de l'ordre : trier avant pour choisir le bon.

## À retenir

- Définir la clé, puis la règle de survie.
- Compter les lignes avant et après.
- Une comparaison exacte distingue la casse et les espaces.
