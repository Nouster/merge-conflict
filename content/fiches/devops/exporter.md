---
mot: EXPORTER
titre: Exporter Prometheus
niveau: 3
voir_aussi: [PROMETHEUS, SCRAPE, JAUGE]
docs:
  - titre: Prometheus – Exporters and integrations
    url: https://prometheus.io/docs/instrumenting/exporters/
defis:
  - affirmation: "Un exporter modifie le code de l'outil qu'il surveille."
    reponse: faux
    explication: "Il traduit ses stats de l'extérieur."
    phrase: "Un exporter traduit les stats d'un outil de l'extérieur."
  - affirmation: "`node_exporter` expose CPU, mémoire et disque d'une machine."
    reponse: vrai
    explication: "Le plus utilisé."
    phrase: "`node_exporter` expose CPU, mémoire et disque d'une machine."
---

## Définition

Un **exporter** est un petit programme qui **traduit** les statistiques d'un outil (base de données, système, serveur web) en **métriques Prometheus**, sur une page `/metrics`.

## Analogie

Un interprète : l'outil parle sa langue, l'exporter la traduit pour Prometheus.

## En pratique

```bash
docker run -d --name pg-exporter -p 9187:9187 \
  -e DATA_SOURCE_NAME="postgresql://lecteur@db:5432/boutique?sslmode=disable" \
  quay.io/prometheuscommunity/postgres-exporter
```

## Pièges courants

- Lui donner un compte administrateur de la base.
- Exposer sa page sur Internet.

## À retenir

- Un exporter traduit les stats d'un outil de l'extérieur.
- `node_exporter` expose CPU, mémoire et disque d'une machine.
