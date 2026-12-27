---
mot: IPSEC
titre: IPsec
niveau: 3
voir_aussi: [ANYCAST, ENI]
docs:
  - titre: "AWS – Site-to-Site VPN"
    url: https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html
defis:
  - affirmation: "IPsec ne chiffre que le trafic HTTP."
    reponse: faux
    explication: "Il protège les paquets IP, quel que soit le protocole au-dessus."
    phrase: "IPsec agit au niveau IP, pas applicatif."
  - affirmation: "Une connexion VPN site à site AWS propose deux tunnels."
    reponse: vrai
    explication: "Le second prend le relais si le premier tombe."
    phrase: "Il faut configurer les deux tunnels."
---

## Définition

**IPsec** est une suite de protocoles qui **chiffre et authentifie les paquets IP**. Il sert aux VPN entre un réseau d'entreprise et le cloud.

## Analogie

Un tube blindé entre deux bâtiments : tout ce qui passe dedans est protégé.

## En pratique

```hcl
resource "aws_vpn_connection" "site" {
  vpn_gateway_id      = aws_vpn_gateway.gw.id
  customer_gateway_id = aws_customer_gateway.bureau.id
  type                = "ipsec.1"   # tunnels IPsec
}
```

## Pièges courants

- Ne configurer qu'un seul tunnel.
- Laisser la clé partagée apparaître dans le code : elle finit aussi dans le state.

## À retenir

- IPsec agit au niveau IP, pas applicatif.
- Il faut configurer les deux tunnels.
