---
mot: TABLE
titre: "Table"
niveau: 1
voir_aussi: [RESOURCE]
docs:
  - titre: "AWS – Composants de DynamoDB"
    url: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html
defis:
  - affirmation: "Dans DynamoDB, tous les attributs doivent être déclarés à la création."
    reponse: faux
    explication: "Seuls les attributs de clé et d'index sont déclarés."
    phrase: "Déclarer tous les attributs : DynamoDB ne demande que ceux des clés."
  - affirmation: "Une table DynamoDB a une clé de partition."
    reponse: vrai
    explication: "Elle sert à répartir et retrouver les éléments."
    phrase: "Chaque table a une clé de partition."
---

## Définition

Une **table** est la structure d'une base qui **range des éléments**. Avec DynamoDB, chacun est retrouvé par sa **clé**.

## Analogie

Un classeur de fiches : chaque fiche a un numéro, le reste peut varier.

## En pratique

```hcl
resource "aws_dynamodb_table" "users" {
  name         = "users"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "id" # clé de partition
  attribute {
    name = "id"
    type = "S"
  }
}
```

## Pièges courants

- Déclarer tous les attributs : DynamoDB ne demande que ceux des clés.
- Changer la clé après coup : Terraform doit recréer la table.

## À retenir

- Chaque table a une clé de partition.
- La clé se choisit avec soin.
