---
mot: ALERT
titre: "Alerte"
niveau: 1
voir_aussi: [BLAME, LEAN, REVIEW]
docs:
  - titre: "Prometheus – Alerte"
    url: https://prometheus.io/docs/alerting/latest/overview/
defis:
  - affirmation: "Une alerte utile demande à quelqu'un d'agir."
    reponse: vrai
    explication: "Elle doit demander une action."
    phrase: "Une alerte appelle une action."
  - affirmation: "Plus on a d'alertes, plus on est protégé."
    reponse: faux
    explication: "Une alerte sans action possible est inutile."
    phrase: "Plus d'alertes ne veut pas dire plus de sécurité : le bruit les rend invisibles."
---

## Définition

Une **alerte** prévient l'équipe quand une mesure sort de la normale. Elle doit demander une action.

## Analogie

Le détecteur de fumée : il ne sonne que s'il faut agir.

## En pratique

```yaml
- alert: ApiEnPanne
  expr: up == 0   # la cible ne répond plus
  for: 5m
```

## Pièges courants

- Plus d'alertes ne veut pas dire plus de sécurité : le bruit les rend invisibles.
- Une alerte sans action possible est inutile.

## À retenir

- Une alerte appelle une action.
- On alerte sur ce que ressent l'utilisateur.
