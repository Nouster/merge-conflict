---
mot: JAUGE
titre: Jauge (gauge)
niveau: 3
voir_aussi: [PROMETHEUS, SATURATION, TELEMETRIE]
docs:
  - titre: Prometheus – Metric types
    url: https://prometheus.io/docs/concepts/metric_types/
defis:
  - affirmation: "Une jauge ne peut que monter."
    reponse: faux
    explication: "C'est le compteur qui ne fait que monter."
    phrase: "Une jauge monte et descend ; un compteur ne fait que monter."
  - affirmation: "La mémoire utilisée se mesure avec une jauge."
    reponse: vrai
    explication: "Elle monte et descend."
    phrase: "La mémoire utilisée se mesure avec une jauge."
---

## Définition

Une **jauge** (gauge) est une métrique qui **monte et descend** : mémoire utilisée, connexions ouvertes, taille d'une file. Le **compteur**, lui, ne fait que monter.

## Analogie

La jauge d'essence : elle baisse en roulant, remonte à la pompe.

## En pratique

```bash
# format exposé sur /metrics
cat <<'FIN'
# TYPE jvm_memory_used_bytes gauge
jvm_memory_used_bytes{area="heap"} 2.1e+08
FIN
```

## Pièges courants

- Mesurer un nombre de requêtes avec une jauge : on perd tout au redémarrage.
- Calculer un `rate()` sur une jauge.

## À retenir

- Une jauge monte et descend ; un compteur ne fait que monter.
- La mémoire utilisée se mesure avec une jauge.
