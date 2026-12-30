---
mot: PRIVATE
titre: "Privé (private)"
niveau: 1
voir_aussi: [PUBLIC, GATEWAY]
docs:
  - titre: "AWS – Sous-réseaux d'un VPC"
    url: https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html
defis:
  - affirmation: "Une machine d'un sous-réseau privé ne peut jamais sortir vers internet."
    reponse: faux
    explication: "Une passerelle NAT lui permet de sortir sans être joignable."
    phrase: "Confondre privé et coupé du monde : la sortie reste possible par une NAT."
  - affirmation: "Une adresse privée n'est pas routée sur internet."
    reponse: vrai
    explication: "Elle ne sert qu'à l'intérieur du réseau."
    phrase: "Une adresse privée reste interne."
---

## Définition

En cloud, **private** désigne une adresse ou un sous-réseau **non joignable depuis internet**. On y place ce qui doit être protégé.

## Analogie

Les bureaux au fond d'une entreprise : les visiteurs n'y accèdent pas, les employés peuvent sortir.

## En pratique

```hcl
resource "aws_subnet" "db" {
  vpc_id     = aws_vpc.main.id
  cidr_block = "10.0.2.0/24"
  map_public_ip_on_launch = false # privé
}
```

## Pièges courants

- Confondre privé et coupé du monde : la sortie reste possible par une NAT.
- Croire qu'un nom « private » suffit : c'est la table de routage qui compte.

## À retenir

- Une adresse privée reste interne.
- La sortie passe par une NAT.
