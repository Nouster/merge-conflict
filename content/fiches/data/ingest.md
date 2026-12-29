---
mot: INGEST
titre: Ingest (ingestion des données)
niveau: 3
voir_aussi: [ETL, PIPELINE, METADATA]
docs:
  - titre: Elasticsearch – Ingest pipelines
    url: https://www.elastic.co/docs/manage-data/ingest/transform-enrich/ingest-pipelines
defis:
  - affirmation: "Une étape d'ingestion peut transformer un document avant son indexation."
    reponse: vrai
    explication: "C'est le rôle des pipelines."
    phrase: "Les transformations s'appliquent avant le stockage."
  - affirmation: "Modifier un pipeline met à jour les documents déjà indexés."
    reponse: faux
    explication: "Ils restent tels quels."
    phrase: "Changer le pipeline en attendant que l'ancien contenu suive : il ne bouge pas, réindexer."
---

## Définition

L'ingestion est **l'entrée des données dans un système**, souvent avec nettoyage et enrichissement avant stockage. En recherche ou en RAG, c'est là qu'on lit, découpe et indexe les documents.

## Analogie

Le quai de réception d'un entrepôt : on contrôle et on étiquette avant de ranger.

## En pratique

```python
def ingerer(docs, stock):
    for doc in docs:
        propre = doc["texte"].strip().lower()   # transformation
        stock[doc["id"]] = propre               # idempotent par id

stock = {}
lot = [{"id": 1, "texte": " ERREUR disque "}]
ingerer(lot, stock)
ingerer(lot, stock)                             # rejouer sans doublon
print(stock)
```

## Pièges courants

- Changer le pipeline en attendant que l'ancien contenu suive : il ne bouge pas, réindexer.
- Laisser un document invalide bloquer le lot : tout s'arrête, l'isoler dans une file d'erreurs.

## À retenir

- Les transformations s'appliquent avant le stockage.
- Une ingestion rejouable évite les doublons.
