---
mot: SHARD
titre: "Shard"
niveau: 3
voir_aussi: [ENDPOINT, PROVIDER]
docs:
  - titre: "AWS – Concepts de Kinesis Data Streams"
    url: https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html
defis:
  - affirmation: "Ajouter des shards suffit toujours à absorber la charge."
    reponse: faux
    explication: "Si une seule clé reçoit presque tout, son shard reste saturé."
    phrase: "Croire qu'ajouter des shards suffit : une clé mal répartie en sature un seul."
  - affirmation: "Dans un flux Kinesis, la clé de partition décide du shard d'un enregistrement."
    reponse: vrai
    explication: "La clé est hachée, et le résultat désigne un shard."
    phrase: "La clé de partition choisit le shard."
---

## Définition

Un **shard** est une **partition** d'un flux ou d'une base : chacun porte une partie des données, pour **répartir la charge** au lieu de tout faire passer au même endroit.

## Analogie

Plusieurs caisses dans un magasin : chacune sert une partie des clients. Si tous visent la même, les autres ne servent à rien.

## En pratique

```hcl
resource "aws_kinesis_stream" "logs" {
  name        = "logs"
  shard_count = 2 # deux partitions
}
```

## Pièges courants

- Croire qu'ajouter des shards suffit : une clé mal répartie en sature un seul.
- Attendre un ordre global : Kinesis ne garantit l'ordre qu'à l'intérieur d'un shard.

## À retenir

- La clé de partition choisit le shard.
- Plus de shards, plus de débit, et une facture plus élevée.
