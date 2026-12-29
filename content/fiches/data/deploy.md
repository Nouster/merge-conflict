---
mot: DEPLOY
titre: "Déploiement"
niveau: 3
voir_aussi: [SERVE, MONITOR, RETRAIN]
docs:
  - titre: "Kubernetes – Deployments"
    url: https://kubernetes.io/docs/concepts/workloads/controllers/deployment/
defis:
  - affirmation: "Un déploiement met une version du modèle à disposition de ses utilisateurs."
    reponse: vrai
    explication: "Entraîner ne suffit pas : il faut livrer."
    phrase: "Déployer, c'est **mettre une version précise d'un modèle en service pour de vrais appels**."
  - affirmation: "Il vaut mieux basculer tout le trafic d'un coup sur la nouvelle version."
    reponse: faux
    explication: "On livre par étapes."
    phrase: "Basculer tout le trafic d'un coup : commencer par un canari ou un mode shadow."
---

## Définition

Déployer, c'est **mettre une version précise d'un modèle en service pour de vrais appels**. On le fait par étapes, avec un moyen de revenir en arrière.

## Analogie

Ouvrir un nouveau guichet : d'abord pour quelques clients, l'ancien restant prêt.

## En pratique

```python
import random

def route(part_canari=0.05):
    # canari : une petite part du trafic voit la nouvelle version
    return "v2" if random.random() < part_canari else "v1"

random.seed(1)
appels = [route() for _ in range(1000)]
print(appels.count("v2"))  # environ 50
```

## Pièges courants

- Basculer tout le trafic d'un coup : commencer par un canari ou un mode shadow.
- Déployer le modèle sans son prétraitement : versionner et livrer le Pipeline entier.

## À retenir

- Version précise, livraison progressive.
- Toujours un retour arrière.
