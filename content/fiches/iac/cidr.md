---
mot: CIDR
titre: CIDR
niveau: 2
voir_aussi: [ROUTE, LAN]
docs:
  - titre: Documentation d'AWS – Blocs CIDR d'un VPC
    url: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-cidr-blocks.html
defis:
  - affirmation: "Un `/24` contient plus d'adresses qu'un `/16`."
    reponse: faux
    explication: "Plus le nombre est grand, plus la plage est petite."
    phrase: "Croire qu'un grand nombre après la barre donne une grande plage."
  - affirmation: "`10.0.0.0/16` fixe les 16 premiers bits de l'adresse."
    reponse: vrai
    explication: "Les autres bits désignent les adresses de la plage."
    phrase: "Le nombre compte les bits fixés."
---

## Définition

La notation **CIDR** écrit **une plage d'adresses** : une adresse, une barre, puis le nombre de bits fixés.

## Analogie

Un code postal partiel : moins on fixe de chiffres, plus la zone est large.

## En pratique

```hcl
resource "aws_vpc" "main" {
  cidr_block = "10.0.0.0/16" # 65536 adresses
}
```

## Pièges courants

- Croire qu'un grand nombre après la barre donne une grande plage.
- Choisir deux réseaux qui se chevauchent : impossible de les relier proprement.

## À retenir

- Le nombre compte les bits fixés.
- `/32` : une seule adresse.
