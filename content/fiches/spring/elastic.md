---
mot: ELASTIC
titre: "Elasticsearch"
niveau: 3
voir_aussi: ["REDIS", "POSTGRES"]
docs:
  - titre: "Spring Framework – Task Execution and Scheduling"
    url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
  - affirmation: "Elasticsearch conserve des index pour des recherches plein texte rapides."
    reponse: vrai
    explication: "Ses index évitent de parcourir tout le contenu."
    phrase: "Recherche plein texte rapide"
  - affirmation: "Elasticsearch remplace une base relationnelle pour les transactions bancaires."
    reponse: faux
    explication: "Il vise la recherche et l'analyse, pas les transactions ACID."
    phrase: "Elasticsearch est une base relationnelle"
---

## Définition

Moteur de **recherche plein texte distribué**, qui indexe des documents JSON.

## Analogie

Comme l'index d'un livre géant : il dit en un instant sur quelles pages apparaît un mot.

## En pratique

```json
{ "query": { "match": { "titre": "spring" } } }
```

## Pièges courants

- Elasticsearch est une base relationnelle
- Une recherche équivaut à un LIKE SQL

## À retenir

- Recherche plein texte rapide
- Données découpées en index et shards
