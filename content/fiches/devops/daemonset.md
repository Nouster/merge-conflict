---
mot: DAEMONSET
titre: DaemonSet
niveau: 3
voir_aussi: [POD, WORKER, SIDECAR]
docs:
  - titre: Kubernetes – DaemonSet
    url: https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/
defis:
  - affirmation: "Un DaemonSet fixe un nombre de répliques, comme un Deployment."
    reponse: faux
    explication: "Il met un pod par nœud."
    phrase: "Un DaemonSet met un pod par nœud."
  - affirmation: "Un nouveau nœud reçoit automatiquement sa copie."
    reponse: vrai
    explication: "Sans rien faire."
    phrase: "Un nouveau nœud reçoit automatiquement sa copie."
---

## Définition

Un **DaemonSet** place **un pod sur chaque nœud** du cluster. On s'en sert pour les agents : collecte de logs, monitoring, réseau.

## Analogie

Un extincteur par étage : chaque nouvel étage en reçoit un.

## En pratique

```yaml
apiVersion: apps/v1
kind: DaemonSet
metadata:
  name: collecteur-logs
spec:
  selector:
    matchLabels:
      app: collecteur-logs
  template:
    metadata:
      labels:
        app: collecteur-logs
    spec:
      containers:
        - name: agent
          image: fluent/fluent-bit:3.0
```

## Pièges courants

- S'en servir pour une appli métier : un Deployment convient mieux.
- Oublier les limites de ressources : l'agent tourne sur tous les nœuds.

## À retenir

- Un DaemonSet met un pod par nœud.
- Un nouveau nœud reçoit automatiquement sa copie.
