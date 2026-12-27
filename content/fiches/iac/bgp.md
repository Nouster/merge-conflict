---
mot: BGP
titre: BGP
niveau: 2
voir_aussi: [ROUTE, CIDR, TCP]
docs:
  - titre: Documentation d'AWS – Direct Connect
    url: https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html
defis:
  - affirmation: "BGP sert à attribuer des adresses aux machines d'un réseau local."
    reponse: faux
    explication: "C'est le rôle de DHCP ; BGP échange des routes."
    phrase: "Le confondre avec l'attribution d'adresses : il échange des routes."
  - affirmation: "Avec BGP, des réseaux s'annoncent les plages qu'ils savent joindre."
    reponse: vrai
    explication: "Les routes se mettent à jour toutes seules."
    phrase: "Des annonces de plages entre réseaux."
---

## Définition

**BGP** est le protocole par lequel **des réseaux distincts échangent leurs routes**. C'est lui qui relie entre eux les grands réseaux d'internet.

## Analogie

Des transporteurs qui s'échangent la liste des villes qu'ils desservent.

## En pratique

```hcl
resource "aws_dx_bgp_peer" "peer" {
  virtual_interface_id = aws_dx_private_virtual_interface.vif.id
  address_family       = "ipv4"
  bgp_asn              = 65000 # numéro de ton réseau
}
```

## Pièges courants

- Le confondre avec l'attribution d'adresses : il échange des routes.
- Annoncer des plages trop larges : on attire un trafic qui n'est pas pour soi.

## À retenir

- Des annonces de plages entre réseaux.
- Chaque réseau a un numéro (ASN).
