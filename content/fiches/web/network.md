---
mot: NETWORK
titre: Réseau
niveau: 1
voir_aussi: [PING, ETHERNET, ONLINE]
docs:
  - titre: "MDN – Glossaire : Packet"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Packet
defis:
  - affirmation: "Internet est un réseau de réseaux interconnectés."
    reponse: vrai
    explication: "Internet relie entre eux des réseaux appartenant à des opérateurs différents."
    phrase: "Confondre réseau local et Internet : un LAN relie des machines proches, Internet relie des réseaux entre eux."
  - affirmation: "Une machine connectée au réseau est forcément joignable depuis Internet."
    reponse: faux
    explication: "Un pare-feu ou un NAT peut bloquer les connexions entrantes."
    phrase: "Croire qu'une machine connectée au réseau est forcément joignable : un pare-feu ou un NAT peut bloquer les connexions entrantes."
---

## Définition

Un **réseau** informatique relie des machines pour qu'elles échangent des données, par des câbles ou des ondes. Le réseau **Internet** en est le plus grand exemple : un réseau de réseaux.

## Analogie

Un réseau routier : des routes relient les villes, et chaque véhicule choisit son chemin.

## En pratique

```bash
# Lister les interfaces réseau de la machine
ip addr
```

## Pièges courants

- Confondre réseau local et Internet : un LAN relie des machines proches, Internet relie des réseaux entre eux.
- Croire qu'une machine connectée au réseau est forcément joignable : un pare-feu ou un NAT peut bloquer les connexions entrantes.

## À retenir

- Un réseau relie des machines qui échangent des données.
- Internet est un réseau de réseaux.
