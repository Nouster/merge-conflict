---
mot: TEMPO
titre: Grafana Tempo
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Grafana Tempo
  url: https://grafana.com/docs/tempo/latest/
defis:
- affirmation: Tempo stocke les traces qui suivent une requête entre services.
  reponse: vrai
  explication: Une trace suit une requête.
  phrase: Une trace suit une requête
- affirmation: Tempo est l'outil de Grafana qui stocke les logs.
  reponse: faux
  explication: Une trace relie les étapes d'une même requête.
  phrase: 'Confondre traces et logs : une trace relie les étapes d''une même requête.'
---

## Définition

Tempo est **le stockage de traces distribuées de Grafana**. Il permet de suivre une requête à travers plusieurs services pour trouver où elle ralentit.

## Analogie

Le suivi d'un colis, étape par étape, avec la durée de chacune.

## En pratique

```yaml
# tempo.yaml minimal
server:
  http_listen_port: 3200
distributor:
  receivers:
    otlp:
      protocols:
        grpc:   # reçoit les traces OTLP
```

## Pièges courants

- Confondre traces et logs : une trace relie les étapes d'une même requête.
- Perdre le contexte entre services : sans propagation, la trace est coupée en morceaux.

## À retenir

- Une trace suit une requête
- Le contexte se propage d'un service à l'autre
