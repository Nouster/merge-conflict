---
mot: IPAM
titre: "AWS IPAM"
niveau: 3
voir_aussi: [ARN, MULTIAZ]
docs:
  - titre: "AWS – VPC IP Address Manager"
    url: https://docs.aws.amazon.com/vpc/latest/ipam/what-it-is-ipam.html
defis:
  - affirmation: "Deux VPC aux plages identiques peuvent être appairés."
    reponse: faux
    explication: "L'appairage refuse les CIDR qui se chevauchent."
    phrase: "Choisir les plages au hasard, compte par compte."
  - affirmation: "IPAM aide à attribuer des plages sans chevauchement."
    reponse: vrai
    explication: "Les plages sont puisées dans des réserves centrales."
    phrase: "Un plan d'adressage central."
---

## Définition

**IPAM** (IP Address Manager) **gère les plages d'adresses** au même endroit, pour éviter les chevauchements entre réseaux.

## Analogie

Un cadastre : chaque parcelle est attribuée une seule fois.

## En pratique

```hcl
resource "aws_vpc" "app" {
  ipv4_ipam_pool_id   = var.pool_id # réserve centrale
  ipv4_netmask_length = 24
}
```

## Pièges courants

- Choisir les plages au hasard, compte par compte.
- Prévoir des plages trop petites qu'il faudra étendre ensuite.

## À retenir

- Un plan d'adressage central.
- Pas de plages qui se chevauchent.
