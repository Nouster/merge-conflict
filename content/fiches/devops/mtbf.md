---
mot: MTBF
titre: MTBF
niveau: 1
voir_aussi: []
docs:
- titre: Documentation MTBF
  url: https://www.atlassian.com/incident-management/kpis/common-metrics
defis:
- affirmation: Un MTBF élevé signifie des pannes rares.
  reponse: vrai
  explication: MTBF mesure la fiabilité.
  phrase: MTBF mesure la fiabilité
- affirmation: Un MTBF élevé signifie des réparations rapides.
  reponse: faux
  explication: Le premier espace les pannes, le second mesure la réparation.
  phrase: 'Confondre MTBF et MTTR : le premier espace les pannes, le second mesure la réparation.'
---

## Définition

Le MTBF est le **temps moyen entre deux pannes**. Il décrit la fiabilité : plus il est élevé, moins le système tombe souvent.

## Analogie

La distance moyenne parcourue entre deux crevaisons.

## En pratique

```text
Période observée : 720 h
Pannes : 3
Durée d'arrêt totale : 6 h
MTBF = (720 - 6) / 3 = 238 h   <- entre deux pannes
MTTR = 6 / 3 = 2 h
```

## Pièges courants

- Confondre MTBF et MTTR : le premier espace les pannes, le second mesure la réparation.
- Le lire comme une garantie : c'est une moyenne, une panne peut survenir demain.

## À retenir

- MTBF mesure la fiabilité
- Il se lit avec le temps de réparation
