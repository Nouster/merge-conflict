---
mot: MLOPS
titre: "MLOps"
niveau: 3
voir_aussi: [PIPELINE, DEPLOY, MONITOR]
docs:
  - titre: "Google Cloud – MLOps: continuous delivery pipelines"
    url: https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning
defis:
  - affirmation: "Reproduire un modèle demande de connaître les données utilisées."
    reponse: vrai
    explication: "Le même code sur d'autres données donne un autre modèle."
    phrase: "Versionner le code seul : tracer aussi les données, les paramètres et le modèle produit."
  - affirmation: "Le MLOps s'arrête une fois le modèle déployé."
    reponse: faux
    explication: "La surveillance en fait partie."
    phrase: "La surveillance fait partie du produit."
---

## Définition

Le **MLOps** applique les pratiques DevOps au machine learning : **versionner, tester, déployer et surveiller le code, les données et les modèles** de façon reproductible.

## Analogie

Passer du plat réussi une fois chez soi à une cuisine de restaurant, avec recettes, traçabilité et contrôles.

## En pratique

```python
import hashlib, json

run = {
    "code": "a1b2c3d",                       # commit
    "data": hashlib.sha256(b"train.csv v3").hexdigest()[:8],
    "params": {"max_depth": 6},
    "auc": 0.87,
}
print(json.dumps(run, sort_keys=True))       # trace rejouable
```

## Pièges courants

- Versionner le code seul : tracer aussi les données, les paramètres et le modèle produit.
- Automatiser le réentraînement sans barrière de qualité : bloquer la mise en service si les métriques reculent.

## À retenir

- Code, données et modèle se versionnent.
- La surveillance fait partie du produit.
- Un pipeline remplace les manipulations à la main.
