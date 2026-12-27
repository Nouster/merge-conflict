---
mot: MTLS
titre: "TLS mutuel"
niveau: 3
voir_aussi: [SNI, ALPN]
docs:
  - titre: "MDN – Glossaire : TLS"
    url: https://developer.mozilla.org/en-US/docs/Glossary/TLS
defis:
  - affirmation: "mTLS remplace l'authentification de l'utilisateur."
    reponse: faux
    explication: "Il identifie la machine ou le service, pas la personne connectée."
    phrase: "Croire que mTLS remplace l'authentification de l'utilisateur : il identifie la machine ou le service."
  - affirmation: "Le certificat client identifie la machine ou le service."
    reponse: vrai
    explication: "C'est pourquoi on l'emploie entre services plutôt que pour une personne."
    phrase: "Le certificat client identifie la machine ou le service."
---

## Définition

Le **mTLS** (TLS mutuel) demande au client de présenter lui aussi un certificat, en plus de celui du serveur. Les deux côtés s'authentifient, et une connexion sans certificat valide est refusée.

## Analogie

Un badge d'entrée qui vérifie aussi le visiteur, pas seulement le nom affiché sur la porte.

## En pratique

```bash
# Le client présente son certificat et sa clé privée
curl --cert client.pem --key client.key https://api.example.com/
```

## Pièges courants

- Croire que mTLS remplace l'authentification de l'utilisateur : il identifie la machine ou le service.
- Oublier de fournir le certificat client : la connexion est alors refusée.

## À retenir

- mTLS authentifie les deux extrémités de la connexion.
- Le certificat client identifie la machine ou le service.
