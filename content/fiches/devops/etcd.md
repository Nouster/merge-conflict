---
mot: ETCD
titre: etcd
niveau: 3
voir_aussi: [CLUSTER, KUBERNETES, SECRET]
docs:
  - titre: Kubernetes – Operating etcd clusters
    url: https://kubernetes.io/docs/tasks/administer-cluster/configure-upgrade-etcd/
defis:
  - affirmation: "On peut perdre etcd sans conséquence : les pods continuent."
    reponse: faux
    explication: "Le cluster perd tout son état."
    phrase: "Sans etcd, le cluster perd tout son état."
  - affirmation: "etcd utilise l'algorithme Raft pour rester cohérent."
    reponse: vrai
    explication: "Sur plusieurs machines."
    phrase: "etcd utilise l'algorithme Raft pour rester cohérent."
---

## Définition

**etcd** est la **base clé-valeur** où Kubernetes garde **tout l'état** du cluster : objets, configuration, secrets. Elle tourne en plusieurs copies qui s'accordent grâce à l'algorithme Raft.

## Analogie

Le registre de l'état civil : sans lui, plus personne n'existe officiellement.

## En pratique

```bash
ETCDCTL_API=3 etcdctl snapshot save /sauvegardes/etcd-$(date +%F).db
```

## Pièges courants

- Ne jamais la sauvegarder.
- Lancer un nombre pair de copies : il en faut 3 ou 5 pour voter.

## À retenir

- Sans etcd, le cluster perd tout son état.
- etcd utilise l'algorithme Raft pour rester cohérent.
