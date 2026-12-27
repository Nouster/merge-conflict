---
mot: LAN
titre: LAN
niveau: 2
voir_aussi: [NIC, CIDR, SSH]
docs:
  - titre: Documentation d'AWS – Qu'est-ce qu'un LAN ?
    url: https://aws.amazon.com/what-is/lan/
defis:
  - affirmation: "Un LAN relie des sites sur plusieurs continents."
    reponse: faux
    explication: "C'est un WAN ; le LAN reste local."
    phrase: "Confondre LAN et WAN : le LAN est local."
  - affirmation: "Un LAN relie des machines proches, comme celles d'un bureau."
    reponse: vrai
    explication: "Câble ou Wi-Fi."
    phrase: "Un réseau de proximité."
---

## Définition

Un **LAN** est un **réseau local** : il relie des machines proches, dans une maison, un bureau ou un bâtiment.

## Analogie

L'interphone d'un immeuble, comparé au réseau téléphonique mondial.

## En pratique

```bash
ip addr          # adresses de la machine sur le réseau local
ping 192.168.1.1 # la passerelle du LAN
```

## Pièges courants

- Confondre LAN et WAN : le LAN est local.
- Croire qu'une adresse comme `192.168.x.x` est joignable depuis internet.

## À retenir

- Un réseau de proximité.
- Ses adresses sont souvent privées.
