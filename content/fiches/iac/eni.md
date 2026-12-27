---
mot: ENI
titre: Interface réseau (ENI)
niveau: 3
voir_aussi: [EFS, IPSEC]
docs:
  - titre: "AWS – Interfaces réseau élastiques"
    url: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html
defis:
  - affirmation: "L'adresse privée d'une ENI change quand on la rattache à une autre instance."
    reponse: faux
    explication: "L'adresse suit l'interface."
    phrase: "L'ENI garde son adresse."
  - affirmation: "Une ENI porte des groupes de sécurité."
    reponse: vrai
    explication: "Ils s'appliquent à l'interface."
    phrase: "Les groupes de sécurité sont sur l'ENI."
---

## Définition

Une **ENI** (Elastic Network Interface) est une **carte réseau virtuelle** dans un VPC, avec ses adresses et ses groupes de sécurité.

## Analogie

Une carte SIM qu'on déplace d'un téléphone à l'autre en gardant son numéro.

## En pratique

```hcl
resource "aws_network_interface" "web" {
  subnet_id       = var.subnet_id
  private_ips     = ["10.0.1.50"]   # suit l'interface
  security_groups = [var.sg_id]
}
```

## Pièges courants

- Croire qu'elle peut changer de zone de disponibilité.
- Détacher l'interface principale : impossible.

## À retenir

- L'ENI garde son adresse.
- Les groupes de sécurité sont sur l'ENI.
