---
mot: ORCHESTRATION
titre: Orchestration
niveau: 2
voir_aussi: [KUBERNETES, SCALABILITE, CONTENEUR, RESILIENCE]
docs:
  - titre: Kubernetes – Vue d'ensemble
    url: https://kubernetes.io/fr/docs/concepts/overview/what-is-kubernetes/
defis:
  - affirmation: "Un conteneur qui garde un état local se déplace facilement."
    reponse: faux
    explication: "Il ne peut pas être déplacé."
    phrase: "Lancer des conteneurs qui gardent un état local : ils ne peuvent pas être déplacés."
  - affirmation: "Il faut définir des limites de mémoire et de CPU aux conteneurs."
    reponse: vrai
    explication: "L'orchestrateur peut alors les répartir."
    phrase: "Ne pas définir de limites de mémoire et de CPU."
---

## Définition

L'**orchestration** automatise la vie des conteneurs sur un ensemble de machines : où les démarrer, combien en faire tourner, les **redémarrer** quand ils plantent, répartir le trafic, faire les mises à jour sans coupure. Kubernetes est l'orchestrateur dominant ; Docker Swarm et Nomad en sont d'autres.

## Analogie

La régulation d'un réseau de bus : si un bus tombe en panne, un autre part du dépôt, et aux heures de pointe on en ajoute sur les lignes chargées.

## En pratique

```bash
kubectl get nodes                          # les machines du cluster
kubectl scale deployment/api --replicas=5  # plus de copies
kubectl delete pod api-7d9f8-xk2lp         # Kubernetes en recrée un aussitôt
kubectl get pods -w
```

## Pièges courants

- Gérer les conteneurs à la main sur chaque machine dès qu'on en a plusieurs.
- Lancer des conteneurs qui gardent un état local : ils ne peuvent pas être déplacés.
- Ne pas définir de limites de mémoire et de CPU.

## À retenir

- Démarrer, répartir, redémarrer, mettre à l'échelle.
- État voulu déclaré, atteint automatiquement.
- Des conteneurs sans état, déplaçables.
