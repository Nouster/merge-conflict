---
mot: ALERTE
titre: Alerte
niveau: 3
voir_aussi: [MONITORING, OBSERVABILITE, ROLLBACK, LOG]
docs:
  - titre: Google SRE Book – Monitoring Distributed Systems
    url: https://sre.google/sre-book/monitoring-distributed-systems/
defis:
  - affirmation: "Alerter sur chaque pic de CPU rend l'équipe plus réactive."
    reponse: faux
    explication: "On provoque la fatigue des alertes."
    phrase: "Alerter sur chaque pic de CPU : fatigue des alertes."
  - affirmation: "Chaque alerte devrait avoir sa procédure."
    reponse: vrai
    explication: "Sinon, on est réveillé sans savoir quoi faire."
    phrase: "Une procédure pour chaque alerte."
---

## Définition

Une **alerte** prévient un humain quand une métrique franchit un seuil **pendant une certaine durée** : taux d'erreurs au-dessus de 5 % pendant 5 minutes, disque presque plein. Une bonne alerte est **rare**, **actionnable** (on sait quoi faire) et liée à ce que vivent les utilisateurs. Trop d'alertes inutiles, et plus personne ne les lit.

## Analogie

L'alarme incendie : elle doit sonner quand il y a un vrai feu, pas à chaque toast grillé, sinon tout le monde finit par l'ignorer.

## En pratique

```yaml
# Règle d'alerte Prometheus
groups:
  - name: api
    rules:
      - alert: TauxErreursEleve
        expr: rate(http_server_requests_seconds_count{status=~"5.."}[5m]) / rate(http_server_requests_seconds_count[5m]) > 0.05
        for: 5m
        labels:
          severity: page
        annotations:
          summary: "Plus de 5 % d'erreurs sur l'API depuis 5 minutes"
```

## Pièges courants

- Alerter sur chaque pic de CPU : fatigue des alertes.
- Une alerte sans procédure : on est réveillé sans savoir quoi faire.
- Envoyer les alertes dans un canal que personne ne lit.

## À retenir

- Rare, actionnable, orientée utilisateur.
- Un seuil et une durée.
- Une procédure pour chaque alerte.
