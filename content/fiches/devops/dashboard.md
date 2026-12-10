---
mot: DASHBOARD
titre: Tableau de bord
niveau: 3
voir_aussi: [GRAFANA, MONITORING, SLO]
docs:
  - titre: Google SRE Book – Monitoring Distributed Systems
    url: https://sre.google/sre-book/monitoring-distributed-systems/
defis:
  - affirmation: "Plus un tableau de bord a de courbes, plus il est utile."
    reponse: faux
    explication: "Trop de courbes noient l'info."
    phrase: "Trop de courbes noient l'info."
  - affirmation: "Un bon tableau répond à une question précise."
    reponse: vrai
    explication: "« Le service va-t-il bien ? »"
    phrase: "Un bon tableau répond à une question précise."
---

## Définition

Un **tableau de bord** (dashboard) **regroupe les courbes clés** d'un service sur un écran : trafic, erreurs, latence, saturation. On doit voir en quelques secondes si tout va bien.

## Analogie

Le tableau de bord d'une voiture : vitesse, essence, voyants. Pas la pression de chaque soupape.

## En pratique

```bash
# exporter un tableau Grafana pour le garder dans Git
curl -s -H "Authorization: Bearer $GRAFANA_TOKEN" \
  https://grafana.example/api/dashboards/uid/boutique > dashboards/boutique.json
```

## Pièges courants

- Cinquante courbes sur un écran : on ne voit plus rien.
- Des couleurs qui ne disent pas ce qui est grave.

## À retenir

- Trop de courbes noient l'info.
- Un bon tableau répond à une question précise.
