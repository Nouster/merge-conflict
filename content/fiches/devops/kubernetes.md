---
mot: KUBERNETES
titre: Kubernetes
niveau: 3
voir_aussi: [ORCHESTRATION, SCALABILITE, ROLLBACK, SECRET]
docs:
  - titre: Kubernetes – Vue d'ensemble
    url: https://kubernetes.io/fr/docs/concepts/overview/what-is-kubernetes/
defis:
  - affirmation: "Avec Kubernetes, on déclare l'état voulu et il l'atteint."
    reponse: vrai
    explication: "Plutôt que de donner des ordres."
    phrase: "On déclare l'état voulu, Kubernetes l'atteint."
  - affirmation: "`kubectl edit` est la bonne façon de modifier les ressources."
    reponse: faux
    explication: "On modifie les fichiers YAML versionnés."
    phrase: "Modifier les ressources à la main (`kubectl edit`) au lieu des fichiers versionnés."
---

## Définition

**Kubernetes** (K8s) est l'orchestrateur de conteneurs le plus utilisé. On lui **déclare** l'état voulu dans des fichiers YAML (« 3 copies de l'API, version 1.4 ») et il s'occupe en permanence de l'atteindre : il démarre les conteneurs (dans des **pods**), les redémarre s'ils plantent, répartit le trafic et gère les mises à jour.

## Analogie

Un chef d'orchestre qui connaît la partition : si un musicien s'absente, il en fait venir un remplaçant sans arrêter le concert.

## En pratique

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
        - name: api
          image: ghcr.io/equipe/api:1.4.0
          ports:
            - containerPort: 8080
          readinessProbe:
            httpGet:
              path: /actuator/health
              port: 8080
```

```bash
kubectl apply -f deployment.yaml
kubectl get pods -l app=api
```

## Pièges courants

- Adopter Kubernetes pour une petite application : la complexité dépasse le bénéfice.
- Oublier les sondes de santé : du trafic part vers des pods pas prêts.
- Modifier les ressources à la main (`kubectl edit`) au lieu des fichiers versionnés.

## À retenir

- On déclare l'état voulu, Kubernetes l'atteint.
- Pods, déploiements, services.
- Fichiers YAML versionnés.
