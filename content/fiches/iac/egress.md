---
mot: EGRESS
titre: "Egress (trafic sortant)"
niveau: 2
voir_aussi: [PROVIDER, RESOURCE]
docs:
  - titre: "Terraform AWS – aws_security_group"
    url: https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/security_group
defis:
  - affirmation: "Un security group créé par Terraform garde la règle sortante « tout autoriser » d'AWS."
    reponse: faux
    explication: "Terraform la retire : il faut la déclarer."
    phrase: "Oublier la règle : la machine ne peut plus télécharger ses paquets."
  - affirmation: "Une règle egress filtre le trafic qui quitte la ressource."
    reponse: vrai
    explication: "Ingress filtre les arrivées, egress les départs."
    phrase: "Egress sort, ingress entre."
---

## Définition

L'**egress** est le **trafic sortant**. Dans un security group AWS, les règles `egress` disent vers où une ressource a le droit d'émettre.

## Analogie

Le contrôle des bagages à la sortie d'un bâtiment, distinct de l'accueil à l'entrée.

## En pratique

```hcl
egress {   # tout le trafic sortant autorisé
  from_port   = 0
  to_port     = 0
  protocol    = "-1"
  cidr_blocks = ["0.0.0.0/0"]
}
```

## Pièges courants

- Oublier la règle : la machine ne peut plus télécharger ses paquets.
- Ouvrir tout le sortant par réflexe en production.

## À retenir

- Egress sort, ingress entre.
- Terraform attend une règle explicite.
