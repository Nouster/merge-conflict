---
mot: SNI
titre: "Indication du nom d'hôte"
niveau: 3
voir_aussi: [ALPN, MTLS]
docs:
  - titre: "MDN – Glossaire : TLS"
    url: https://developer.mozilla.org/en-US/docs/Glossary/TLS
defis:
  - affirmation: "SNI chiffre le nom de domaine demandé."
    reponse: faux
    explication: "Le nom part en clair dans le ClientHello, sauf avec ECH."
    phrase: "Croire que SNI chiffre le nom de domaine : il part en clair, sauf avec ECH."
  - affirmation: "Sans SNI, un serveur mutualisé ne sait pas quel certificat présenter."
    reponse: vrai
    explication: "Le serveur n'a pas le nom demandé pour choisir le certificat."
    phrase: "Sans SNI, un serveur mutualisé ne sait pas quel certificat présenter."
---

## Définition

Le **SNI** (Server Name Indication) indique dans le ClientHello TLS le nom de domaine visé. Le serveur peut ainsi présenter le bon certificat quand plusieurs sites partagent une même adresse IP.

## Analogie

Une plaque sur le paquet qui indique le destinataire, avant même d'ouvrir le colis.

## En pratique

```bash
# Le serveur choisit le certificat du site demandé
openssl s_client -connect 203.0.113.10:443 -servername shop.example < /dev/null
```

## Pièges courants

- Croire que SNI chiffre le nom de domaine : il part en clair, sauf avec ECH.
- Confondre SNI et ALPN : SNI indique le nom, ALPN le protocole.

## À retenir

- SNI indique le nom de domaine au début de TLS.
- Sans SNI, un serveur mutualisé ne sait pas quel certificat présenter.
