---
mot: ROUTE
titre: Route
niveau: 2
voir_aussi: [CIDR, ALB, BGP]
docs:
  - titre: Documentation d'AWS – Tables de routage
    url: https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html
defis:
  - affirmation: "Quand deux routes correspondent, c'est la première déclarée qui gagne."
    reponse: faux
    explication: "La plage la plus précise l'emporte, pas l'ordre."
    phrase: "Croire que l'ordre des routes compte : la plage la plus précise gagne."
  - affirmation: "Une route associe une plage de destination à une cible."
    reponse: vrai
    explication: "Par exemple `0.0.0.0/0` vers une passerelle internet."
    phrase: "Une destination, une cible."
---

## Définition

Une **route** dit **vers où envoyer le trafic** destiné à une plage d'adresses. Les routes sont rangées dans une table associée à des sous-réseaux.

## Analogie

Un panneau à un carrefour : pour telle ville, prendre telle sortie.

## En pratique

```hcl
resource "aws_route" "internet" {
  route_table_id         = aws_route_table.public.id
  destination_cidr_block = "0.0.0.0/0" # tout le reste
  gateway_id             = aws_internet_gateway.gw.id
}
```

## Pièges courants

- Croire que l'ordre des routes compte : la plage la plus précise gagne.
- Mélanger routes intégrées à la table et ressources `aws_route` : elles s'écrasent.

## À retenir

- Une destination, une cible.
- La plus précise gagne.
