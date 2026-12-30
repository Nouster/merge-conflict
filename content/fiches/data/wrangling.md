---
mot: WRANGLING
titre: "Data wrangling"
niveau: 2
voir_aussi: [PROFILING, JOIN, COERCE]
docs:
  - titre: "pandas – Reshaping and pivot tables"
    url: https://pandas.pydata.org/docs/user_guide/reshaping.html
defis:
  - affirmation: "Des transformations écrites en code peuvent être rejouées."
    reponse: vrai
    explication: "C'est la reproductibilité."
    phrase: "Retoucher le fichier à la main : impossible à rejouer ; écrire les étapes en code."
  - affirmation: "Il est sans risque d'écraser le fichier brut pendant le nettoyage."
    reponse: faux
    explication: "L'erreur serait irréversible."
    phrase: "Écraser les données brutes : une erreur devient irréversible ; conserver l'original."
---

## Définition

Le data **wrangling** consiste à **transformer des données brutes en une forme exploitable** : corriger, typer, joindre, restructurer. Le profilage observe ; lui agit.

## Analogie

Trier, laver et découper les légumes avant de pouvoir cuisiner.

## En pratique

```python
import pandas as pd

brut = pd.DataFrame({"ville": [" Lyon", "lyon "], "prix": ["10", "?"]})
brut["ville"] = brut["ville"].str.strip().str.title()      # harmoniser
brut["prix"] = pd.to_numeric(brut["prix"], errors="coerce")  # typer
print(brut)
```

## Pièges courants

- Retoucher le fichier à la main : impossible à rejouer ; écrire les étapes en code.
- Écraser les données brutes : une erreur devient irréversible ; conserver l'original.

## À retenir

- Du brut vers l'exploitable.
- Des étapes reproductibles.
