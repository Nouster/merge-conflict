---
mot: SERVE
titre: "Servir un modèle"
niveau: 3
voir_aussi: [DEPLOY, STREAM, MONITOR]
docs:
  - titre: "MLflow – Deployment"
    url: https://mlflow.org/docs/latest/ml/deployment/deploy-model-locally/
  - titre: "Ray Serve"
    url: https://docs.ray.io/en/latest/serve/index.html
defis:
  - affirmation: "Servir un modèle, c'est répondre à des demandes de prédiction, souvent par le réseau."
    reponse: vrai
    explication: "Le modèle reste chargé et à l'écoute."
    phrase: "Servir un modèle, c'est **le garder chargé derrière une interface qui répond aux demandes de prédiction**."
  - affirmation: "Le service peut prétraiter les données autrement que l'entraînement."
    reponse: faux
    explication: "Le modèle attend les mêmes transformations."
    phrase: "Prétraiter différemment en service et à l'entraînement : servir le Pipeline complet."
---

## Définition

Servir un modèle, c'est **le garder chargé derrière une interface qui répond aux demandes de prédiction**. Cela impose de penser latence, charge et format des entrées.

## Analogie

Un guichet ouvert : l'employé reste à son poste et traite chaque demande.

## En pratique

```python
import json
from sklearn.linear_model import LinearRegression

modele = LinearRegression().fit([[1], [2]], [2, 4])  # chargé une fois

def repondre(corps: str) -> str:
    x = json.loads(corps)["x"]
    y = modele.predict([[x]])[0]
    return json.dumps({"y": round(float(y), 2)})

print(repondre('{"x": 3}'))
```

## Pièges courants

- Prétraiter différemment en service et à l'entraînement : servir le Pipeline complet.
- Accepter n'importe quelle entrée : valider le schéma avant de prédire.

## À retenir

- Charger une fois, répondre souvent.
- Mêmes transformations qu'à l'entraînement.
