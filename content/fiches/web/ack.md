---
mot: ACK
titre: "Accusé de réception"
niveau: 3
voir_aussi: [AMQP, QOS]
docs:
  - titre: "RFC 9293 – TCP"
    url: https://www.rfc-editor.org/rfc/rfc9293
defis:
  - affirmation: "Dans une file, un message reste en attente tant que le consommateur n'a pas envoyé son ACK."
    reponse: vrai
    explication: "Sans ACK, le broker considère le message comme non traité."
    phrase: "Croire qu'un message est traité dès qu'il est livré : il ne l'est qu'après l'ACK du consommateur."
  - affirmation: "Dans TCP, le drapeau ACK est absent de presque tous les segments."
    reponse: faux
    explication: "Il est présent dans presque tous les segments, sauf le tout premier SYN."
    phrase: "Confondre l'ACK TCP et l'ACK applicatif : TCP accuse les octets, le broker accuse un message."
---

## Définition

Un **ACK** est un accusé de réception : dans TCP, il confirme les octets reçus ; dans une file de messages, il confirme au broker qu'un message est traité.

## Analogie

L'accusé de réception postal : il prouve que la lettre est arrivée et qu'elle peut être considérée comme livrée.

## En pratique

```bash
tcpdump -n 'tcp[tcpflags] & tcp-ack != 0' -c 3
ss -tn state established
```

## Pièges courants

- Croire qu'un message est traité dès qu'il est livré : il ne l'est qu'après l'ACK du consommateur.
- Confondre l'ACK TCP et l'ACK applicatif : TCP accuse les octets, le broker accuse un message.

## À retenir

- Dans une file, le broker ne supprime un message qu'après son ACK.
- Dans TCP, presque chaque segment porte le drapeau ACK.
