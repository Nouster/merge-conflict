---
mot: CONTRACT
titre: "Contrat de données"
niveau: 3
voir_aussi: [METADATA, SHAPE, MONITOR]
docs:
  - titre: "dbt – Model contracts"
    url: https://docs.getdbt.com/docs/mesh/govern/model-contracts
  - titre: "Data Contract CLI"
    url: https://pypi.org/project/datacontract-cli/
defis:
  - affirmation: "Un contrat de données fixe ce qu'un producteur s'engage à livrer."
    reponse: vrai
    explication: "Colonnes, types et règles sont écrits."
    phrase: "Un contrat de données est **un accord vérifiable entre producteur et consommateur sur la forme et le sens des données**."
  - affirmation: "Contrôler les types suffit à un contrat de données."
    reponse: faux
    explication: "Une valeur bien typée peut être absurde."
    phrase: "Ne contrôler que les types : ajouter des bornes, des unités et des valeurs permises."
---

## Définition

Un contrat de données est **un accord vérifiable entre producteur et consommateur sur la forme et le sens des données**. Une livraison non conforme est bloquée tôt.

## Analogie

Le bon de commande : à la réception, on vérifie avant de mettre en stock.

## En pratique

```python
import pandas as pd

contrat = {"age": (0, 120), "montant": (0, 10_000)}
df = pd.DataFrame({"age": [31, 45], "montant": [20.0, 990000.0]})

for col, (mini, maxi) in contrat.items():
    if not df[col].between(mini, maxi).all():   # règle vérifiée
        print("rupture de contrat :", col)
```

## Pièges courants

- Ne contrôler que les types : ajouter des bornes, des unités et des valeurs permises.
- Vérifier seulement à l'entraînement : appliquer le contrat aussi aux données de production.

## À retenir

- Des règles écrites et testées.
- Échouer tôt, près de la source.
