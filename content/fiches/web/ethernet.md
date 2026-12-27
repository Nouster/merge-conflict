---
mot: ETHERNET
titre: Ethernet
niveau: 1
voir_aussi: [NETWORK, ONLINE, PROTOCOL]
docs:
  - titre: IEEE 802.3 – Groupe de travail Ethernet
    url: https://www.ieee802.org/3/
defis:
  - affirmation: "Ethernet est une norme de réseau filaire pour les réseaux locaux."
    reponse: vrai
    explication: "Ethernet décrit le câblage et les trames échangées sur un réseau local filaire."
    phrase: "Confondre Ethernet et Wi-Fi : le Wi-Fi utilise les ondes radio, Ethernet un câble."
  - affirmation: "Ethernet est un logiciel qu'il faut installer sur chaque ordinateur."
    reponse: faux
    explication: "Ethernet est une norme de câblage et de trames, pas un programme."
    phrase: "Croire qu'Ethernet est un logiciel : c'est une norme de câblage et de trames, pas un programme."
---

## Définition

**Ethernet** est la norme de réseau **filaire** la plus répandue pour les réseaux locaux. Chaque carte porte une adresse MAC, et les trames circulent entre les machines reliées au même réseau.

## Analogie

Une salle de classe où chacun lève la main avant de parler, sur un même câble.

## En pratique

```bash
# Voir l'état et la vitesse de l'interface Ethernet
ip link show eth0
```

## Pièges courants

- Croire qu'Ethernet est un logiciel : c'est une norme de câblage et de trames, pas un programme.
- Confondre Ethernet et Wi-Fi : le Wi-Fi utilise les ondes radio, Ethernet un câble.

## À retenir

- Ethernet = réseau local filaire.
- Chaque carte a une adresse MAC.
