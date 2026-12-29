---
mot: CLEAN
titre: "Données propres (clean)"
niveau: 2
voir_aussi: [DEDUP, MISSING, CAST]
docs:
  - titre: "pandas – Working with text data"
    url: https://pandas.pydata.org/docs/user_guide/text.html
defis:
  - affirmation: "Un nettoyage écrit en code peut être rejoué sur de nouvelles données."
    reponse: vrai
    explication: "C'est l'intérêt d'un script face aux retouches manuelles."
    phrase: "Un nettoyage se code pour pouvoir être rejoué."
  - affirmation: "Nettoyer consiste à supprimer toute ligne imparfaite."
    reponse: faux
    explication: "La suppression aveugle peut biaiser les résultats."
    phrase: "Supprimer toute ligne imparfaite : d'abord comprendre l'erreur, car la suppression peut biaiser l'échantillon."
---

## Définition

Des données **clean** sont **corrigées, cohérentes et exploitables** : types justes, libellés harmonisés, doublons et valeurs impossibles traités. Sans cette étape, un modèle apprend les erreurs avec le reste.

## Analogie

Laver et trier les légumes avant de cuisiner : la recette ne rattrape pas la terre restée dans la salade. Ici, le « propre » dépend toutefois de la question posée.

## En pratique

```python
import pandas as pd

df = pd.DataFrame({"ville": [" Lyon", "lyon", "Nice"], "age": [31, 31, -4]})
df["ville"] = df["ville"].str.strip().str.title()  # harmonise les libellés
df.loc[df["age"] < 0, "age"] = float("nan")       # valeur impossible
propre = df.drop_duplicates()
```

## Pièges courants

- Nettoyer directement le fichier source : travailler sur une copie et garder les données brutes.
- Supprimer toute ligne imparfaite : d'abord comprendre l'erreur, car la suppression peut biaiser l'échantillon.

## À retenir

- Propre = cohérent et fidèle à la réalité mesurée.
- Un nettoyage se code pour pouvoir être rejoué.
