---
mot: KUBELET
titre: kubelet
niveau: 1
voir_aussi: []
docs:
- titre: Documentation kubelet
  url: https://kubernetes.io/docs/concepts/architecture/
defis:
- affirmation: Le kubelet lance et surveille les conteneurs sur son nœud.
  reponse: vrai
  explication: Il exécute, le scheduler place.
  phrase: Il exécute, le scheduler place
- affirmation: Le kubelet décide sur quel nœud placer chaque pod.
  reponse: faux
  explication: C'est le rôle du scheduler.
  phrase: 'Croire que le kubelet choisit le nœud d''un pod : c''est le rôle du scheduler.'
---

## Définition

Le kubelet est **l'agent qui tourne sur chaque nœud Kubernetes**. Il veille à ce que les conteneurs des pods qui lui sont confiés tournent et restent sains.

## Analogie

Le chef d'étage qui applique le planning et signale les absents.

## En pratique

```bash
# état de l'agent sur le nœud
systemctl status kubelet
journalctl -u kubelet -n 50   # ses logs
kubectl describe node node-1
```

## Pièges courants

- Croire que le kubelet choisit le nœud d'un pod : c'est le rôle du scheduler.
- Le chercher parmi les pods : avec kubeadm, c'est un service du système.

## À retenir

- Il exécute, le scheduler place
- Ses logs expliquent un nœud NotReady
