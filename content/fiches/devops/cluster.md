---
mot: CLUSTER
titre: Cluster Kubernetes
niveau: 3
voir_aussi: [KUBERNETES, WORKER, ETCD]
docs:
  - titre: Kubernetes – Cluster Architecture
    url: https://kubernetes.io/docs/concepts/architecture/
defis:
  - affirmation: "Dans un cluster, chaque nœud décide seul des pods qu'il lance."
    reponse: faux
    explication: "Le plan de contrôle décide, les nœuds exécutent."
    phrase: "Le plan de contrôle décide, les nœuds exécutent."
  - affirmation: "Un cluster continue de servir si un nœud de travail tombe."
    reponse: vrai
    explication: "Ses pods sont recréés ailleurs."
    phrase: "Si un nœud tombe, ses pods sont recréés ailleurs."
---

## Définition

Un **cluster** Kubernetes est un **ensemble de machines** pilotées comme une seule. Le **plan de contrôle** (API, planificateur, etcd) décide ; les **nœuds de travail** font tourner les pods.

## Analogie

Un orchestre : le chef ne joue pas, les musiciens jouent ce qu'il indique.

## En pratique

```bash
kubectl cluster-info
kubectl get nodes -o wide
```

## Pièges courants

- Un plan de contrôle sur une seule machine : s'il tombe, plus rien ne se pilote.
- Tout mettre dans un seul cluster, recette et prod mélangées.

## À retenir

- Le plan de contrôle décide, les nœuds exécutent.
- Si un nœud tombe, ses pods sont recréés ailleurs.
