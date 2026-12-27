---
mot: METRICS
titre: Métriques
niveau: 3
voir_aussi: [ARGOCD, LOG]
docs:
  - titre: "Argo CD – Métriques"
    url: https://argo-cd.readthedocs.io/en/stable/operator-manual/metrics/
defis:
  - affirmation: "Les métriques sont le texte détaillé de chaque événement."
    reponse: faux
    explication: "Ce sont des mesures chiffrées ; les événements vont dans les logs."
    phrase: "Métriques : des nombres. Logs : des événements."
  - affirmation: "Prometheus collecte les métriques en interrogeant les services."
    reponse: vrai
    explication: "Il lit régulièrement leur point `/metrics`."
    phrase: "Prometheus va chercher les métriques."
---

## Définition

Les **metrics** sont des **mesures chiffrées** (compteurs, durées, états) exposées par un service pour le surveiller et alerter.

## Analogie

Le tableau de bord d'une voiture : des chiffres qu'on surveille d'un coup d'œil.

## En pratique

```bash
kubectl port-forward svc/argocd-metrics -n argocd 8082
curl localhost:8082/metrics | grep argocd_app_info
```

## Pièges courants

- Les confondre avec les logs.
- Exposer `/metrics` publiquement.

## À retenir

- Métriques : des nombres. Logs : des événements.
- Prometheus va chercher les métriques.
