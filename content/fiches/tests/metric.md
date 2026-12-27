---
mot: METRIC
titre: "Métrique"
niveau: 3
voir_aussi: [METRICS, THRESHOLD, QUALITY, COVERAGE]
docs:
  - titre: "SonarQube – Metric definitions"
    url: https://docs.sonarsource.com/sonarqube-server/latest/user-guide/code-metrics/metrics-definition/
defis:
  - affirmation: "L'évolution d'une métrique est plus parlante qu'une valeur seule."
    reponse: vrai
    explication: "On voit si la situation s'améliore."
    phrase: "La tendance renseigne plus qu'une valeur isolée."
  - affirmation: "Un seul chiffre suffit à juger un code."
    reponse: faux
    explication: "Il faut croiser plusieurs mesures."
    phrase: "Juger la qualité d'un code sur un seul chiffre."
---

## Définition

Une **metric** est **une grandeur mesurée et nommée**, comme la couverture ou la duplication. Un Quality Gate compare chacune à une condition.

## Analogie

Une seule ligne d'un bulletin de santé : la tension, par exemple.

## En pratique

```json
{
  "metric": "coverage",
  "value": "81.2"
}
```

## Pièges courants

- Faire de la mesure un objectif et la gonfler artificiellement.
- Juger la qualité d'un code sur un seul chiffre.

## À retenir

- Une métrique a un nom, une valeur et une unité ou un type.
- La tendance renseigne plus qu'une valeur isolée.
