---
mot: KUBELET
titre: kubelet
niveau: 3
voir_aussi: [WORKER, POD, PROBE]
docs:
  - titre: Kubernetes – kubelet
    url: https://kubernetes.io/docs/reference/command-line-tools-reference/kubelet/
defis:
  - affirmation: "Le kubelet tourne seulement sur le plan de contrôle."
    reponse: faux
    explication: "Il tourne sur chaque nœud."
    phrase: "Le kubelet tourne sur chaque nœud."
  - affirmation: "Le kubelet lance les sondes de santé des pods."
    reponse: vrai
    explication: "Et redémarre ceux qui échouent."
    phrase: "Il lance les sondes de santé des pods."
---

## Définition

Le **kubelet** est l'**agent** présent **sur chaque nœud**. Il reçoit la liste des pods à faire tourner, les démarre via le moteur de conteneurs, lance leurs sondes et remonte leur état.

## Analogie

Le contremaître de chaque atelier : il reçoit les ordres et fait tourner les machines.

## En pratique

```bash
systemctl status kubelet          # sur un nœud
journalctl -u kubelet --since "10 min ago"
```

## Pièges courants

- Chercher dans les logs du pod un problème que seul le kubelet signale.
- Oublier qu'un kubelet arrêté rend le nœud « NotReady ».

## À retenir

- Le kubelet tourne sur chaque nœud.
- Il lance les sondes de santé des pods.
