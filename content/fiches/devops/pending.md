---
mot: PENDING
titre: "État Pending"
niveau: 3
voir_aussi: [DAEMONSET, PROBE, CONFIGMAP]
docs:
  - titre: "Kubernetes – État Pending"
    url: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/
defis:
  - affirmation: "Un pod Pending n'a pas encore démarré."
    reponse: vrai
    explication: "Un pod **Pending** est accepté mais pas encore lancé : ressources, image ou volume manquent."
    phrase: "Pas encore placé."
  - affirmation: "Un pod Pending a planté."
    reponse: faux
    explication: "Des demandes trop grandes bloquent la planification."
    phrase: "Pending n'est pas un plantage : rien n'a encore démarré."
---

## Définition

Un pod **Pending** est accepté mais pas encore lancé : ressources, image ou volume manquent.

## Analogie

Le passager en liste d'attente.

## En pratique

```bash
kubectl describe pod api-7f9 | tail -5   # évènements
```

## Pièges courants

- Pending n'est pas un plantage : rien n'a encore démarré.
- Des demandes trop grandes bloquent la planification.

## À retenir

- Pas encore placé.
- Lire les évènements.
