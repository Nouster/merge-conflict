---
mot: ETL
titre: "ETL (extract, transform, load)"
niveau: 2
voir_aussi: [RAW, MELT, ASSERT]
docs:
  - titre: "Wikipedia – Extract, transform, load"
    url: https://en.wikipedia.org/wiki/Extract,_transform,_load
defis:
  - affirmation: "Dans un ETL, la transformation précède le chargement."
    reponse: vrai
    explication: "C'est l'ordre des lettres."
    phrase: "Un ETL **extrait des données de leurs sources, les transforme, puis les charge** dans la destination."
  - affirmation: "Un ELT transforme les données avant de les charger."
    reponse: faux
    explication: "Il charge d'abord le brut."
    phrase: "L'ELT charge d'abord le brut et transforme ensuite, sur place."
---

## Définition

Un ETL **extrait des données de leurs sources, les transforme, puis les charge** dans la destination. Seules des données déjà mises en forme y arrivent. L'ELT charge d'abord le brut et transforme ensuite, sur place.

## Analogie

Une cuisine centrale : les légumes sont lavés et coupés avant d'être livrés au restaurant.

## En pratique

```python
import csv
import io
import sqlite3

source = io.StringIO("ville,prix\n lyon ,10\nParis,12\n")
lignes = csv.DictReader(source)                      # extract
propres = [(l["ville"].strip().title(), int(l["prix"]))
           for l in lignes]                          # transform
base = sqlite3.connect(":memory:")
base.execute("CREATE TABLE ventes (ville TEXT, prix INT)")
base.executemany("INSERT INTO ventes VALUES (?, ?)", propres)  # load
```

## Pièges courants

- Lancer deux fois le chargement et doubler les lignes : rendre l'étape rejouable (remplacement ou clé unique).
- Jeter le brut après transformation : le conserver permet de corriger une règle et de rejouer.

## À retenir

- Extraire, transformer, charger.
- ELT : on transforme après le chargement.
