---
mot: TRAFIC
titre: Trafic
niveau: 3
voir_aussi: [SATURATION, AUTOSCALING, PERCENTILE]
docs:
  - titre: Google SRE Book – The Four Golden Signals
    url: https://sre.google/sre-book/monitoring-distributed-systems/#xref_monitoring_golden-signals
defis:
  - affirmation: "Le trafic d'un site reste stable toute la journée."
    reponse: faux
    explication: "Il a des pics, qu'il faut prévoir."
    phrase: "Il a des pics, qu'il faut prévoir."
  - affirmation: "Le trafic se mesure souvent en requêtes par seconde."
    reponse: vrai
    explication: "Pour un service web."
    phrase: "Le trafic se mesure souvent en requêtes par seconde."
---

## Définition

Le **trafic** mesure la **demande** que reçoit un service : requêtes par seconde pour un site, messages par seconde pour une file. C'est un des quatre signaux d'or.

## Analogie

Le nombre de clients qui passent la porte d'un magasin chaque minute.

## En pratique

```bash
# requêtes par seconde sur 5 minutes (PromQL)
echo 'sum(rate(http_requests_total[5m]))'
```

## Pièges courants

- Dimensionner pour le trafic moyen et tomber au premier pic.
- Confondre une baisse de trafic avec une bonne nouvelle : c'est parfois une panne.

## À retenir

- Le trafic se mesure souvent en requêtes par seconde.
- Il a des pics, qu'il faut prévoir.
