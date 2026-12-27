---
mot: TRANSIT
titre: "Transit gateway"
niveau: 3
voir_aussi: [CLOUD, COMPTE]
docs:
  - titre: "AWS – Transit Gateway"
    url: https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html
defis:
  - affirmation: "Un appairage entre A et B puis B et C relie automatiquement A et C."
    reponse: faux
    explication: "L'appairage de VPC n'est pas transitif."
    phrase: "Croire l'appairage transitif : A ne joint pas C en passant par B."
  - affirmation: "Une transit gateway relie de nombreux réseaux par un point central."
    reponse: vrai
    explication: "Chaque VPC ou VPN s'y attache une fois."
    phrase: "Transit gateway : un carrefour entre réseaux."
---

## Définition

Une **transit gateway** est un **carrefour** qui relie de nombreux réseaux (VPC, VPN) : chacun s'y attache une fois, au lieu d'être relié à tous les autres.

## Analogie

Une gare centrale : les villes passent par elle plutôt que d'avoir une ligne directe entre chaque paire.

## En pratique

```hcl
resource "aws_ec2_transit_gateway" "hub" {
  description = "carrefour des VPC"
}
```

## Pièges courants

- Croire l'appairage transitif : A ne joint pas C en passant par B.
- Oublier les tables de routage : l'attachement seul ne suffit pas à faire circuler le trafic.

## À retenir

- Transit gateway : un carrefour entre réseaux.
- Elle évite la toile d'appairages.
