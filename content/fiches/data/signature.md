---
mot: SIGNATURE
titre: "Signature (d'une fonction ou d'un modèle)"
niveau: 3
voir_aussi: [CONTRACT, TOOL]
docs:
  - titre: "MLflow – Model Signatures"
    url: https://mlflow.org/docs/latest/ml/model/signatures/
  - titre: "Python – inspect.signature"
    url: https://docs.python.org/3/library/inspect.html#inspect.signature
defis:
  - affirmation: "Une signature décrit les entrées et sorties attendues."
    reponse: vrai
    explication: "Elle sert de contrat."
    phrase: "Une signature est **la description des entrées et des sorties d'une fonction ou d'un modèle** : noms, types et parfois formes."
  - affirmation: "Une signature garantit que les valeurs reçues sont réalistes."
    reponse: faux
    explication: "Elle ne porte que sur la structure."
    phrase: "Croire que les valeurs sont contrôlées : la signature décrit noms et types, ajoutez des tests de plausibilité."
---

## Définition

Une signature est **la description des entrées et des sorties d'une fonction ou d'un modèle** : noms, types et parfois formes. Elle permet de refuser tôt un appel mal formé, et de présenter un outil à un agent.

## Analogie

La fiche d'une prise électrique : elle dit quoi brancher, pas si l'appareil fonctionne.

## En pratique

```python
import inspect

def chercher(question: str, k: int = 5) -> list:
    return []

sig = inspect.signature(chercher)
print(sig)
print(list(sig.parameters))  # noms attendus par l'outil
```

## Pièges courants

- Croire que les valeurs sont contrôlées : la signature décrit noms et types, ajoutez des tests de plausibilité.
- Enregistrer un modèle sans exemple d'entrée : l'appelant devine le format, joignez signature et exemple.

## À retenir

- Un contrat d'entrée et de sortie.
- Structure, pas qualité.
