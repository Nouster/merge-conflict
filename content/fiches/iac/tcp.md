---
mot: TCP
titre: TCP
niveau: 2
voir_aussi: [SSH, LISTENER, LAN]
docs:
  - titre: RFC 9293 – Transmission Control Protocol
    url: https://www.rfc-editor.org/rfc/rfc9293.html
defis:
  - affirmation: "TCP envoie les données sans établir de connexion."
    reponse: faux
    explication: "C'est UDP ; TCP ouvre d'abord une connexion."
    phrase: "Confondre TCP et UDP : seul TCP établit une connexion."
  - affirmation: "TCP retransmet les données perdues."
    reponse: vrai
    explication: "Il vise une livraison complète et ordonnée."
    phrase: "Fiable et ordonné."
---

## Définition

**TCP** est un **protocole de transport avec connexion** : les données arrivent complètes et dans l'ordre.

## Analogie

Un appel téléphonique : on décroche, on se parle, on fait répéter ce qui a manqué.

## En pratique

```bash
nc -vz serveur 22   # le port TCP répond-il ?
ss -tln             # ports TCP en écoute
```

## Pièges courants

- Confondre TCP et UDP : seul TCP établit une connexion.
- Croire qu'un port ouvert prouve que l'application fonctionne.

## À retenir

- Fiable et ordonné.
- Connexion, ordre, retransmission.
