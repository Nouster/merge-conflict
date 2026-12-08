---
mot: SIDECAR
titre: Sidecar
niveau: 3
voir_aussi: [POD, CONTENEUR, OBSERVABILITE]
docs:
  - titre: Documentation Kubernetes – Sidecar Containers
    url: https://kubernetes.io/docs/concepts/workloads/pods/sidecar-containers/
---

## Définition

Un **sidecar** est un **conteneur auxiliaire** placé dans le même pod que l'application. Il s'occupe d'une tâche transverse (envoyer les logs, servir de proxy, renouveler des certificats) sans que le code de l'application change.

## Analogie

Le side-car d'une moto : il voyage collé à elle, porte des bagages, mais ne conduit pas.

## En pratique

```yaml
spec:
  containers:
    - name: api
      image: ghcr.io/acme/api:1.4.0
    - name: envoi-logs              # le sidecar, dans le même pod
      image: fluent/fluent-bit:3.0
```

## Pièges courants

- En ajouter un par besoin : chaque pod consomme vite deux fois plus de mémoire.
- Oublier qu'il vit et meurt avec le pod : s'il plante en boucle, l'application est touchée aussi.

## À retenir

- Conteneur auxiliaire dans le même pod.
- Logs, proxy, certificats, sans changer le code.
- La base des service mesh.
