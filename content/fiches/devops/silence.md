---
mot: SILENCE
titre: "Silence d'alerte"
niveau: 3
voir_aussi: [TRACE, SCRAPE, EXPORTER]
docs:
  - titre: "Prometheus – Silence d'alerte"
    url: https://prometheus.io/docs/alerting/latest/overview/
defis:
  - affirmation: "Un silence a une durée."
    reponse: vrai
    explication: "Un **silence** coupe temporairement les notifications d'alertes choisies."
    phrase: "Temporaire."
  - affirmation: "Un silence corrige la cause de l'alerte."
    reponse: faux
    explication: "Oublier sa fin masque la panne suivante."
    phrase: "Un silence ne résout rien : l'alerte reste active."
---

## Définition

Un **silence** coupe temporairement les notifications d'alertes choisies.

## Analogie

Mettre le téléphone en sourdine pendant une réunion.

## En pratique

```bash
amtool silence add alertname=DiskFull --duration=2h --comment="maintenance"
```

## Pièges courants

- Un silence ne résout rien : l'alerte reste active.
- Oublier sa fin masque la panne suivante.

## À retenir

- Temporaire.
- Avec une raison.
