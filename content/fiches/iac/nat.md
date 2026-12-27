---
mot: NAT
titre: NAT
niveau: 3
voir_aussi: [CLOUD, LANDINGZONE]
docs:
  - titre: Documentation AWS – Passerelles NAT
    url: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html
defis:
  - affirmation: "Une passerelle NAT permet à Internet d'ouvrir une connexion vers une machine privée."
    reponse: faux
    explication: "Seules les connexions sortantes partent de l'intérieur ; les réponses reviennent."
    phrase: "Compter sur elle pour exposer un service : elle ne sert qu'aux sorties."
  - affirmation: "Une passerelle NAT publique se place dans un sous-réseau public."
    reponse: vrai
    explication: "Elle a besoin d'un accès à Internet."
    phrase: "La passerelle NAT vit côté public."
---

## Définition

Le **NAT** **traduit les adresses** : des machines privées **sortent** vers Internet derrière une adresse commune, sans être joignables de l'extérieur.

## Analogie

Une boîte postale commune : le courrier part au nom de l'immeuble.

## En pratique

```hcl
resource "aws_nat_gateway" "sortie" {
  allocation_id = aws_eip.nat.id
  subnet_id     = aws_subnet.public.id  # côté public
}
```

## Pièges courants

- Compter sur elle pour exposer un service : elle ne sert qu'aux sorties.
- Oublier la route du sous-réseau privé vers la passerelle.

## À retenir

- La passerelle NAT vit côté public.
- Service facturé : surveiller son coût.
