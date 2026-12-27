---
mot: KINESIS
titre: "Amazon Kinesis"
niveau: 2
voir_aussi: [PROVIDER, RESOURCE]
docs:
  - titre: "AWS – Kinesis Data Streams"
    url: https://docs.aws.amazon.com/streams/latest/dev/introduction.html
defis:
  - affirmation: "Un enregistrement lu dans un flux Kinesis est aussitôt supprimé."
    reponse: faux
    explication: "Il reste pendant la durée de rétention."
    phrase: "Le confondre avec SQS, où un message traité est supprimé."
  - affirmation: "Plusieurs applications peuvent lire le même flux."
    reponse: vrai
    explication: "Chacune suit sa position."
    phrase: "des producteurs écrivent, des consommateurs lisent au fil de l'eau."
---

## Définition

**Kinesis** gère des **flux de données** en continu : des producteurs écrivent, des consommateurs lisent au fil de l'eau.

## Analogie

Une chaîne de télévision en différé : chacun regarde à son rythme, l'émission reste un temps disponible.

## En pratique

```hcl
resource "aws_kinesis_stream" "clics" {
  name        = "clics"
  shard_count = 1   # capacité du flux
}
```

## Pièges courants

- Le confondre avec SQS, où un message traité est supprimé.
- Choisir une clé de partition unique : un seul shard travaille.

## À retenir

- Flux continu et rejouable.
- La capacité dépend des shards.
