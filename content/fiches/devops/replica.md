---
mot: REPLICA
titre: Replica
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Replica
  url: https://kubernetes.io/docs/concepts/workloads/controllers/deployment/
defis:
- affirmation: Un Deployment recrée un pod pour garder le nombre de replicas demandé.
  reponse: vrai
  explication: Le contrôleur maintient le nombre demandé.
  phrase: Le contrôleur maintient le nombre demandé
- affirmation: Les replicas d'un Deployment partagent automatiquement leur mémoire.
  reponse: faux
  explication: Les copies ne le partagent pas, il faut un stockage externe.
  phrase: 'Stocker l''état dans un pod : les copies ne le partagent pas, il faut un stockage externe.'
---

## Définition

Un replica est **une copie identique d'un pod**. En avoir plusieurs répartit la charge et maintient le service si l'une tombe.

## Analogie

Plusieurs caisses ouvertes dans un magasin.

## En pratique

```yaml
apiVersion: apps/v1
kind: Deployment
metadata: {name: web}
spec:
  replicas: 3   # trois copies
  selector: {matchLabels: {app: web}}
  template:
    metadata: {labels: {app: web}}
    spec: {containers: [{name: web, image: nginx}]}
```

## Pièges courants

- Stocker l'état dans un pod : les copies ne le partagent pas, il faut un stockage externe.
- Supprimer un pod pour réduire : le contrôleur le recrée, il faut changer replicas.

## À retenir

- Le contrôleur maintient le nombre demandé
- Des copies sans état propre
