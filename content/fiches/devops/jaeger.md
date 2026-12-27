---
mot: JAEGER
titre: "Jaeger"
niveau: 3
voir_aussi: [TELEMETRY, SCRAPE, AGENT]
docs:
  - titre: "www.jaegertracing.io – Jaeger"
    url: https://www.jaegertracing.io/docs/
defis:
  - affirmation: "Jaeger affiche le chemin d'une requête entre services."
    reponse: vrai
    explication: "**Jaeger** collecte et affiche les traces distribuées pour suivre une requête entre services."
    phrase: "Traces distribuées."
  - affirmation: "Les traces remplacent les métriques."
    reponse: faux
    explication: "Sans propagation du contexte, la trace est coupée."
    phrase: "Des traces ne remplacent pas les métriques : elles expliquent un cas."
---

## Définition

**Jaeger** collecte et affiche les traces distribuées pour suivre une requête entre services.

## Analogie

Le suivi d'un colis étape par étape.

## En pratique

```bash
docker run -d -p 16686:16686 jaegertracing/all-in-one
```

## Pièges courants

- Des traces ne remplacent pas les métriques : elles expliquent un cas.
- Sans propagation du contexte, la trace est coupée.

## À retenir

- Traces distribuées.
- Vue en cascade.
