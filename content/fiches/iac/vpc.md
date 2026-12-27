---
mot: VPC
titre: "VPC"
niveau: 3
voir_aussi: [RDS, EKS]
docs:
  - titre: "AWS – Qu'est-ce qu'Amazon VPC ?"
    url: https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html
defis:
  - affirmation: "Tout sous-réseau d'un VPC est accessible depuis Internet."
    reponse: faux
    explication: "Il faut une route vers une passerelle Internet, et les règles de sécurité doivent l'autoriser."
    phrase: "Croire qu'un sous-réseau est public par nature : c'est sa table de routage qui le décide."
  - affirmation: "Un VPC est découpé en sous-réseaux."
    reponse: vrai
    explication: "Chaque sous-réseau vit dans une seule zone de disponibilité."
    phrase: "Des sous-réseaux, chacun dans une zone."
---

## Définition

Un **VPC** est un **réseau privé virtuel** isolé chez AWS. On choisit ses adresses, ses sous-réseaux et ses routes pour maîtriser qui peut joindre quoi.

## Analogie

Un immeuble privé : tu décides des étages, des couloirs et des portes qui donnent sur la rue.

## En pratique

```hcl
resource "aws_vpc" "main" {
  cidr_block = "10.0.0.0/16" # plage d'adresses du réseau
}
```

## Pièges courants

- Croire qu'un sous-réseau est public par nature : c'est sa table de routage qui le décide.
- Choisir des plages qui se chevauchent : relier les réseaux devient impossible.

## À retenir

- Des sous-réseaux, chacun dans une zone.
- La table de routage fait le public ou le privé.
