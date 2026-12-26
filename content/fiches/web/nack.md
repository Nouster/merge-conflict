---
mot: NACK
titre: "Accusé de réception négatif"
niveau: 3
voir_aussi: [STUN]
docs:
  - titre: "RFC 4585 – Extended RTP Profile (feedback RTP)"
    url: https://www.rfc-editor.org/rfc/rfc4585
defis:
  - affirmation: "Un NACK est un accusé de réception négatif qui demande une retransmission."
    reponse: vrai
    explication: "Le texte de la fiche le dit : Un NACK est un accusé de réception négatif qui demande une retransmission."
    phrase: "Un NACK est un accusé de réception négatif qui demande une retransmission."
  - affirmation: "Un NACK confirme qu'un paquet est bien arrivé à destination."
    reponse: faux
    explication: "C'est l'ACK qui confirme ; le NACK signale au contraire une perte."
    phrase: "Confondre NACK et ACK : l'ACK confirme la réception, le NACK annonce une perte à corriger."
---

## Définition

Un **NACK** (accusé de réception négatif) est un message du récepteur qui signale un paquet manquant ou corrompu. L'émetteur peut alors renvoyer uniquement ce paquet.

## Analogie

Un « je n'ai pas reçu la page 3 » qui demande de la renvoyer, au lieu de répéter tout le livre.

## En pratique

```text
Émetteur -> Récepteur : paquets 101, 102, 104
Récepteur -> Émetteur : NACK pour le paquet 103
Émetteur -> Récepteur : retransmission du paquet 103
```

## Pièges courants

- Confondre NACK et ACK : l'ACK confirme la réception, le NACK annonce une perte à corriger.
- Supposer que tout protocole utilise un NACK : TCP repose sur des ACK cumulatifs et des retransmissions, pas sur des NACK.

## À retenir

- Un NACK est un accusé de réception négatif qui demande une retransmission.
- Dans RTP, le feedback défini par la RFC 4585 inclut un NACK pour les paquets perdus.
