---
mot: AUTOSCALING
titre: Autoscaling
niveau: 3
voir_aussi: [HPA, SCALABILITE, HORIZONTAL]
docs:
  - titre: Kubernetes – Autoscaling Workloads
    url: https://kubernetes.io/docs/concepts/workloads/autoscaling/
defis:
  - affirmation: "L'autoscaling remplace la planification de capacité."
    reponse: faux
    explication: "Il a des limites : max d'instances, budget, démarrage."
    phrase: "Il a des limites : maximum d'instances, budget, temps de démarrage."
  - affirmation: "Une appli lente à démarrer profite moins de l'autoscaling."
    reponse: vrai
    explication: "Le renfort arrive après le pic."
    phrase: "Une appli lente à démarrer profite moins de l'autoscaling."
---

## Définition

L'**autoscaling** **ajoute ou retire des instances automatiquement** selon la charge : CPU, requêtes par seconde, taille d'une file. On paie ce qu'on utilise et on tient les pics.

## Analogie

Un supermarché qui ouvre des caisses quand la file s'allonge.

## En pratique

```bash
kubectl autoscale deployment boutique --min=2 --max=10 --cpu-percent=70
```

## Pièges courants

- Une appli qui met deux minutes à démarrer : le pic est passé avant le renfort.
- Oublier un maximum : la facture explose sur une attaque.

## À retenir

- Une appli lente à démarrer profite moins de l'autoscaling.
- Il a des limites : maximum d'instances, budget, temps de démarrage.
