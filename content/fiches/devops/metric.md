---
mot: METRIC
titre: "Métrique"
niveau: 1
voir_aussi: [BLAME, LEAN, SCRUM]
docs:
  - titre: "Prometheus – Métrique"
    url: https://prometheus.io/docs/concepts/metric_types/
defis:
  - affirmation: "Une métrique se suit dans le temps."
    reponse: vrai
    explication: "Elle montre la tendance et déclenche des alertes."
    phrase: "Valeur suivie dans le temps."
  - affirmation: "La moyenne suffit à décrire l'expérience de tous."
    reponse: faux
    explication: "Mesurer tout sans regarder ne sert à rien."
    phrase: "Une moyenne seule cache les utilisateurs les plus mal servis."
---

## Définition

Une **métrique** est une valeur mesurée dans le temps. Elle montre la tendance et déclenche des alertes.

## Analogie

Le compteur de vitesse.

## En pratique

```text
http_requests_total{status="500"} 12
```

## Pièges courants

- Une moyenne seule cache les utilisateurs les plus mal servis.
- Mesurer tout sans regarder ne sert à rien.

## À retenir

- Valeur suivie dans le temps.
- Base des alertes.
