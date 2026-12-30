---
mot: DRAIN
titre: Drain d'un nœud
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Drain d'un nœud
  url: https://kubernetes.io/docs/tasks/administer-cluster/safely-drain-node/
defis:
- affirmation: kubectl drain évacue les pods avant une maintenance.
  reponse: vrai
  explication: Drainer avant la maintenance.
  phrase: Drainer avant la maintenance
- affirmation: Un nœud drainé reprend tout seul des pods après la maintenance.
  reponse: faux
  explication: Les pods sont coupés net.
  phrase: 'Éteindre le nœud sans drainer : les pods sont coupés net.'
---

## Définition

Drainer, c'est **évacuer proprement les pods d'un nœud** avant une maintenance. Le nœud est d'abord fermé aux nouveaux pods, puis les présents sont évincés.

## Analogie

Faire sortir les clients avant de fermer une salle pour travaux.

## En pratique

```bash
# évacuer le nœud
kubectl drain node-1 --ignore-daemonsets
# maintenance, puis réouverture
kubectl uncordon node-1
```

## Pièges courants

- Éteindre le nœud sans drainer : les pods sont coupés net.
- Oublier uncordon après les travaux : le nœud ne reçoit plus aucun pod.

## À retenir

- Drainer avant la maintenance
- Rouvrir le nœud ensuite
