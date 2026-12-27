---
mot: ZONE
titre: "Zone de disponibilité"
niveau: 1
voir_aussi: [AWS, CLOUD, BACKUP]
docs:
  - titre: Fournisseur AWS de Terraform – aws_availability_zone
    url: https://registry.terraform.io/providers/hashicorp/aws/latest/docs/data-sources/availability_zone
defis:
  - affirmation: "Une zone et une région désignent la même chose."
    reponse: faux
    explication: "Une région contient plusieurs zones."
    phrase: "La confondre avec la région, qui en contient plusieurs."
  - affirmation: "Des serveurs sur deux zones résistent mieux à une panne."
    reponse: vrai
    explication: "Les zones sont isolées les unes des autres."
    phrase: "Deux zones valent mieux qu'une."
---

## Définition

Une **zone** de disponibilité est une **partie isolée d'une région** cloud, avec sa propre alimentation et son réseau.

## Analogie

Deux bâtiments d'une même ville : un incendie dans l'un épargne l'autre.

## En pratique

```hcl
data "aws_availability_zones" "dispo" {
  state = "available"   # zones utilisables de la région
}
```

## Pièges courants

- La confondre avec la région, qui en contient plusieurs.
- Tout placer dans une seule zone.

## À retenir

- Région > zones.
- Deux zones valent mieux qu'une.
