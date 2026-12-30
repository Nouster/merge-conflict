---
mot: SUBNET
titre: Subnet (sous-réseau)
niveau: 1
voir_aussi: [CLOUD, RESOURCE]
docs:
  - titre: Documentation d'Amazon VPC – Sous-réseaux
    url: https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html
defis:
  - affirmation: "Un sous-réseau AWS peut s'étendre sur plusieurs zones de disponibilité."
    reponse: faux
    explication: "Il appartient à une seule zone."
    phrase: "Croire qu'un seul sous-réseau suffit pour la haute disponibilité."
  - affirmation: "Un sous-réseau reçoit une plage d'adresses du VPC."
    reponse: vrai
    explication: "Elle se note en CIDR."
    phrase: "Le VPC se découpe en sous-réseaux."
---

## Définition

Un **subnet** est une **tranche** d'un réseau privé (VPC), avec sa plage d'adresses, dans **une seule zone**.

## Analogie

Un étage d'immeuble, avec sa propre série de numéros de bureaux.

## En pratique

```hcl
resource "aws_subnet" "a" {
  vpc_id            = aws_vpc.main.id
  cidr_block        = "10.0.1.0/24"
  availability_zone = "eu-west-3a"
}
```

## Pièges courants

- Croire qu'un seul sous-réseau suffit pour la haute disponibilité.
- Placer une base de données dans un sous-réseau public.

## À retenir

- Le VPC se découpe en sous-réseaux.
- Une seule zone.
