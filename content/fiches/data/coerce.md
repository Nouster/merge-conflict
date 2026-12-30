---
mot: COERCE
titre: "Coercition avec errors=\"coerce\""
niveau: 2
voir_aussi: [FILL, PROFILING]
docs:
  - titre: "pandas – to_numeric"
    url: https://pandas.pydata.org/docs/reference/api/pandas.to_numeric.html
defis:
  - affirmation: "Avec `errors=\"coerce\"`, une valeur illisible devient manquante."
    reponse: vrai
    explication: "Elle est remplacée par NaN."
    phrase: "Avec `errors=\"coerce\"`, pandas **convertit ce qu'il peut et remplace le reste par une valeur manquante**."
  - affirmation: "`to_numeric` lit sans réglage `\"12,5\"` comme douze et demi."
    reponse: faux
    explication: "La virgule n'est pas reconnue."
    phrase: "Penser que `\"12,5\"` sera compris : la virgule décimale donne NaN ; la remplacer d'abord par un point."
---

## Définition

Avec `errors="coerce"`, pandas **convertit ce qu'il peut et remplace le reste par une valeur manquante**. L'option par défaut, `raise`, arrête au contraire tout à la première valeur illisible.

## Analogie

Un guichet qui laisse vide la case illisible au lieu de rejeter tout le dossier.

## En pratique

```python
import pandas as pd

brut = pd.Series(["10", "12.5", "n/a"])
propre = pd.to_numeric(brut, errors="coerce")  # "n/a" devient NaN
print(propre.isna().sum(), "valeur perdue")
```

## Pièges courants

- Convertir sans compter les nouveaux trous : une colonne entière peut se vider en silence ; comparer les manquants avant et après.
- Penser que `"12,5"` sera compris : la virgule décimale donne NaN ; la remplacer d'abord par un point.

## À retenir

- L'illisible devient manquant.
- Toujours compter les dégâts.
