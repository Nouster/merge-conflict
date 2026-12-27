---
mot: ELASTIC
titre: ELASTIC
niveau: 2
voir_aussi: [NOSQL, INDEX]
docs:
  - titre: Documentation Elasticsearch
    url: https://www.elastic.co/guide/en/elasticsearch/reference/current/index.html
defis:
  - affirmation: "Elasticsearch s'interroge avec du SQL standard."
    reponse: faux
    explication: "On l'interroge en JSON, pas avec les jointures SQL."
    phrase: "Le croire interchangeable avec une base SQL : il ne propose pas les jointures SQL de PostgreSQL."
  - affirmation: "Elasticsearch stocke des documents JSON et les indexe avec Lucene."
    reponse: vrai
    explication: "Lucene est la bibliothèque de recherche sur laquelle il repose."
    phrase: "Il stocke des documents JSON et les indexe avec Lucene."
---

## Définition

**Elasticsearch** (souvent appelé « Elastic ») est un moteur de recherche et d'analyse qui stocke des documents JSON et les indexe grâce à Lucene. Il n'utilise pas SQL : on l'interroge en JSON, et il sert surtout à chercher du texte et à alimenter des tableaux de bord.

## Analogie

L'index à la fin d'un livre : on retrouve vite les pages qui parlent d'un mot, sans relire tout le livre. L'analogie s'arrête là : Elasticsearch ne remplace pas une base relationnelle pour les données à jointurer.

## En pratique

```json
{
  "query": {
    "match": { "titre": "base de données" }
  }
}
```

## Pièges courants

- Le croire interchangeable avec une base SQL : il ne propose pas les jointures SQL de PostgreSQL.
- Penser que chaque recherche lit tous les documents : c'est l'index inversé qui la rend rapide.

## À retenir

- Il stocke des documents JSON et les indexe avec Lucene.
- On l'interroge avec une requête JSON, pas en SQL.
- Il sert surtout à la recherche de texte.
