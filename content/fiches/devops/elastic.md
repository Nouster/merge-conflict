---
mot: ELASTIC
titre: "Élasticité"
niveau: 3
voir_aussi: [HORIZONTAL, SPIKE, LAMBDA]
docs:
  - titre: "Kubernetes – Élasticité"
    url: https://kubernetes.io/docs/concepts/workloads/autoscaling/
defis:
  - affirmation: "Un système élastique sait aussi réduire sa capacité."
    reponse: vrai
    explication: "L'**élasticité** ajuste les ressources à la charge, à la hausse comme à la baisse."
    phrase: "S'adapte à la charge."
  - affirmation: "Être élastique consiste seulement à grandir."
    reponse: faux
    explication: "Une base qui ne suit pas annule le gain."
    phrase: "Monter n'est pas tout : redescendre évite de payer pour rien."
---

## Définition

L'**élasticité** ajuste les ressources à la charge, à la hausse comme à la baisse.

## Analogie

L'accordéon.

## En pratique

```yaml
minReplicas: 2
maxReplicas: 20
```

## Pièges courants

- Monter n'est pas tout : redescendre évite de payer pour rien.
- Une base qui ne suit pas annule le gain.

## À retenir

- S'adapte à la charge.
- Dans les deux sens.
