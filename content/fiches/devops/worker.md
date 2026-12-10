---
mot: WORKER
titre: Nœud de travail (worker)
niveau: 3
voir_aussi: [CLUSTER, KUBELET, POD]
docs:
  - titre: Kubernetes – Nodes
    url: https://kubernetes.io/docs/concepts/architecture/nodes/
defis:
  - affirmation: "Les nœuds de travail stockent l'état du cluster."
    reponse: faux
    explication: "C'est etcd, dans le plan de contrôle."
    phrase: "Un nœud de travail exécute ; l'état du cluster est dans etcd."
  - affirmation: "`kubectl drain` vide un nœud avant une maintenance."
    reponse: vrai
    explication: "Ses pods partent ailleurs."
    phrase: "`kubectl drain` vide un nœud avant une maintenance."
---

## Définition

Un **nœud de travail** (worker) est une machine du cluster qui **fait tourner les pods**. Il porte un kubelet et un moteur de conteneurs ; il exécute, il ne décide pas.

## Analogie

Un ouvrier sur un chantier : il construit ce que le plan prévoit.

## En pratique

```bash
kubectl get nodes
kubectl drain worker-2 --ignore-daemonsets   # avant une maintenance
kubectl uncordon worker-2                    # remis en service
```

## Pièges courants

- Éteindre un nœud sans le vider : des pods tombent d'un coup.
- N'avoir qu'un seul nœud de travail en prod.

## À retenir

- `kubectl drain` vide un nœud avant une maintenance.
- Un nœud de travail exécute ; l'état du cluster est dans etcd.
