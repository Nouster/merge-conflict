---
mot: REPLICA
titre: "Réplica"
niveau: 3
voir_aussi: [SHARD, SERVE, DEPLOY]
docs:
  - titre: "Kubernetes – Deployments"
    url: https://kubernetes.io/docs/concepts/workloads/controllers/deployment/
defis:
  - affirmation: "Un réplica est une copie interchangeable d'un service ou de données."
    reponse: vrai
    explication: "Il sert à tenir la charge et les pannes."
    phrase: "Un réplica est **une copie identique d'un service ou de données, qui partage la charge et prend le relais en cas de panne**."
  - affirmation: "Ajouter des réplicas réduit toujours la latence d'une requête isolée."
    reponse: faux
    explication: "La copie n'accélère pas un calcul unique."
    phrase: "Attendre une requête plus rapide : un réplica augmente le débit et la disponibilité, pas la vitesse d'un calcul isolé."
---

## Définition

Un réplica est **une copie identique d'un service ou de données, qui partage la charge et prend le relais en cas de panne**. Devant un modèle, un répartiteur distribue les requêtes entre les copies.

## Analogie

Plusieurs caisses ouvertes au supermarché : la file avance, mais chaque passage dure autant.

## En pratique

```python
from itertools import cycle

replicas = cycle(["api-0", "api-1", "api-2"])

for requete in range(5):
    # tourniquet : chaque copie prend son tour
    print(requete, next(replicas))
```

## Pièges courants

- Attendre une requête plus rapide : un réplica augmente le débit et la disponibilité, pas la vitesse d'un calcul isolé.
- Garder l'état de session dans une copie : la requête suivante peut arriver ailleurs, stockez-le à l'extérieur.

## À retenir

- Copie, pas découpage.
- Services sans état : mise à l'échelle simple.
