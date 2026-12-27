---
mot: RESET
titre: "Réinitialisation de connexion"
niveau: 3
voir_aussi: [PEER, TRACING]
docs:
  - titre: "MDN – Glossaire : TCP"
    url: https://developer.mozilla.org/en-US/docs/Glossary/TCP
defis:
  - affirmation: "RST et FIN ferment la connexion de la même façon."
    reponse: faux
    explication: "RST coupe sans préavis, FIN ferme proprement."
    phrase: "Croire que RST et FIN sont équivalents : RST coupe sans préavis, FIN ferme proprement."
  - affirmation: "FIN ferme la connexion proprement."
    reponse: vrai
    explication: "Les données en attente sont alors envoyées avant la fermeture."
    phrase: "FIN ferme la connexion proprement."
---

## Définition

Une **réinitialisation** (reset) ferme brutalement une connexion TCP, avec un paquet `RST`, au lieu de la fermeture propre par `FIN`. Les données non lues peuvent alors être perdues.

## Analogie

Un coup de fil raccroché au milieu d'une phrase, au lieu d'un au revoir.

## En pratique

```text
Client -> Serveur : SYN
Serveur -> Client : SYN-ACK
Client -> Serveur : ACK
Serveur -> Client : RST
```

## Pièges courants

- Croire que RST et FIN sont équivalents : RST coupe sans préavis, FIN ferme proprement.
- Confondre un RST TCP et un code HTTP : le premier est au niveau transport.

## À retenir

- RST coupe la connexion brutalement.
- FIN ferme la connexion proprement.
