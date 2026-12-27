---
mot: SPIKE
titre: "Pic de charge"
niveau: 3
voir_aussi: [SHARD, HPA, STICKY]
docs:
  - titre: "grafana.com – Pic de charge"
    url: https://grafana.com/docs/k6/latest/
defis:
  - affirmation: "Un pic peut arriver avant que l'autoscaler réagisse."
    reponse: vrai
    explication: "Un **spike** est une hausse brutale et brève du trafic."
    phrase: "Hausse soudaine."
  - affirmation: "L'autoscaling est instantané."
    reponse: faux
    explication: "Sans file ni limite, le service tombe."
    phrase: "L'autoscaler n'est pas instantané : le pic peut passer avant."
---

## Définition

Un **spike** est une hausse brutale et brève du trafic.

## Analogie

La foule à l'ouverture des soldes.

## En pratique

```javascript
export const options = { stages: [{ duration: "10s", target: 1000 }] };
```

## Pièges courants

- L'autoscaler n'est pas instantané : le pic peut passer avant.
- Sans file ni limite, le service tombe.

## À retenir

- Hausse soudaine.
- À tester.
