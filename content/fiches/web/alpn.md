---
mot: ALPN
titre: "Négociation de protocole TLS"
niveau: 3
voir_aussi: [SNI, GRPC]
docs:
  - titre: "MDN – Glossaire : ALPN"
    url: https://developer.mozilla.org/en-US/docs/Glossary/ALPN
defis:
  - affirmation: "ALPN sert à chiffrer la connexion."
    reponse: faux
    explication: "Le chiffrement vient de TLS ; ALPN choisit le protocole applicatif."
    phrase: "Croire que ALPN sert à chiffrer : il choisit seulement le protocole applicatif."
  - affirmation: "ALPN choisit le protocole applicatif pendant la poignée de main TLS."
    reponse: vrai
    explication: "La négociation se fait dans le même échange que la poignée de main."
    phrase: "ALPN choisit le protocole applicatif pendant la poignée de main TLS."
---

## Définition

**ALPN** est une extension TLS qui permet au client d'annoncer les protocoles applicatifs qu'il sait parler, comme `h2` ou `http/1.1`. Le serveur choisit l'un d'eux pendant la poignée de main, sans aller-retour supplémentaire.

## Analogie

Une commande au restaurant : on indique dès l'entrée les plats acceptés, et la cuisine choisit ce qu'elle peut servir.

## En pratique

```bash
# Le client annonce h2 puis http/1.1 pendant la poignée de main
openssl s_client -alpn h2,http/1.1 -connect example.com:443 < /dev/null | grep -i alpn
```

## Pièges courants

- Croire que ALPN sert à chiffrer : il choisit seulement le protocole applicatif.
- Confondre ALPN et SNI : SNI transmet le nom d'hôte, ALPN le protocole.

## À retenir

- ALPN choisit le protocole applicatif pendant la poignée de main TLS.
- Le serveur répond avec un seul protocole de la liste.
