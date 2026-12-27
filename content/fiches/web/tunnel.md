---
mot: TUNNEL
titre: "Tunnel réseau"
niveau: 3
voir_aussi: [NGROK]
docs:
  - titre: "Wikipédia – Tunneling protocol"
    url: https://en.wikipedia.org/wiki/Tunneling_protocol
defis:
  - affirmation: "Un tunnel fait passer un trafic à travers un réseau en l'encapsulant dans une autre connexion."
    reponse: vrai
    explication: "Le texte de la fiche le dit : Un tunnel fait passer un trafic à travers un réseau en l'encapsulant dans une autre connexion."
    phrase: "Un tunnel fait passer un trafic à travers un réseau en l'encapsulant dans une autre connexion."
  - affirmation: "Un tunnel est une connexion qui ne peut transporter que du HTTP."
    reponse: faux
    explication: "Il encapsule n'importe quel trafic dans un autre protocole ou une connexion chiffrée."
    phrase: "Croire qu'un tunnel anonymise tout : les deux extrémités connaissent toujours le trafic qui les traverse."
---

## Définition

Un **tunnel** encapsule un trafic dans un autre protocole ou une connexion chiffrée, pour le faire passer à travers un réseau. Une redirection de port SSH avec `-L` ouvre par exemple un tunnel vers un service distant.

## Analogie

Un passage souterrain : les véhicules traversent sans voir ce qui se passe au-dessus.

## En pratique

```bash
ssh -L 8080:localhost:80 utilisateur@serveur.exemple.fr
# Le port 8080 local relaie le port 80 vu depuis le serveur
```

## Pièges courants

- Croire qu'un tunnel anonymise tout : les deux extrémités connaissent toujours le trafic qui les traverse.
- Laisser un tunnel ouvert : le port reste exposé tant que la session tourne.

## À retenir

- Un tunnel fait passer un trafic à travers un réseau en l'encapsulant dans une autre connexion.
- Une redirection de port SSH avec `-L` est un tunnel vers un service distant.
