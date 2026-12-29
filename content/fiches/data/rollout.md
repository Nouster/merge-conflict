---
mot: ROLLOUT
titre: "Rollout (déploiement progressif)"
niveau: 3
voir_aussi: [DEPLOY, KSERVE, MONITOR]
docs:
  - titre: "Kubernetes – Deployments"
    url: https://kubernetes.io/docs/concepts/workloads/controllers/deployment/
defis:
  - affirmation: "Pendant un rollout progressif, deux versions peuvent servir en même temps."
    reponse: vrai
    explication: "Les anciens pods restent actifs tant que les nouveaux montent."
    phrase: "Deux versions cohabitent pendant la transition."
  - affirmation: "Un pod déclaré prêt garantit la qualité des prédictions."
    reponse: faux
    explication: "La sonde vérifie que le service répond, pas que ses réponses sont bonnes."
    phrase: "Croire qu'un pod prêt prouve que le modèle prédit bien : surveiller aussi les métriques métier pendant le déploiement."
---

## Définition

Un **rollout** est le **remplacement progressif d'une version en service par la suivante**, avec la possibilité de revenir en arrière. On limite ainsi le nombre d'utilisateurs exposés à un mauvais modèle.

## Analogie

Renouveler les bus d'une ligne un par un : le service continue, et l'on rappelle le nouveau modèle s'il tombe en panne.

## En pratique

```python
import random

PART_V2 = 0.10  # 10 % du trafic vers la nouvelle version

def route(rng):
    return "v2" if rng.random() < PART_V2 else "v1"

rng = random.Random(0)
appels = [route(rng) for _ in range(1000)]
print(appels.count("v2") / len(appels))  # proche de 0.10
```

## Pièges courants

- Croire qu'un pod prêt prouve que le modèle prédit bien : surveiller aussi les métriques métier pendant le déploiement.
- Déployer sans chemin de retour : conserver la version précédente et savoir lancer `kubectl rollout undo`.

## À retenir

- Montée en charge par paliers, avec critères d'arrêt.
- Le retour arrière se prépare avant le déploiement.
- Deux versions cohabitent pendant la transition.
