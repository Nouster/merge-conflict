---
mot: PAQUET
titre: Paquet réseau
niveau: 3
voir_aussi: [CAPTURE, WIRESHARK, LATENCE]
docs:
  - titre: "MDN – Glossaire : Paquet"
    url: https://developer.mozilla.org/fr/docs/Glossary/Packet
defis:
  - affirmation: "Une réponse HTTP voyage toujours en un seul paquet."
    reponse: faux
    explication: "Elle est découpée en de nombreux paquets."
    phrase: "Une réponse HTTP est découpée en de nombreux paquets."
  - affirmation: "Des paquets perdus ralentissent la connexion."
    reponse: vrai
    explication: "Ils doivent être renvoyés."
    phrase: "Un paquet perdu doit être renvoyé et ralentit l'échange."
---

## Définition

Un **paquet** est un petit morceau de données qui voyage sur le réseau, avec une adresse de départ et d'arrivée. Une réponse HTTP est **découpée** en de nombreux paquets, remis dans l'ordre à l'arrivée. Un paquet **perdu** doit être renvoyé, ce qui ralentit l'échange.

## Analogie

Un livre envoyé page par page dans des enveloppes numérotées.

## En pratique

```bash
ping -c 4 exemple.fr
# 4 packets transmitted, 4 received, 0% packet loss
```

## Pièges courants

- Accuser le serveur d'une lenteur due à des paquets perdus sur le Wi-Fi.
- Croire qu'une réponse de 2 Mo part en un seul morceau.

## À retenir

- Une réponse HTTP est découpée en de nombreux paquets.
- Un paquet perdu doit être renvoyé et ralentit l'échange.
