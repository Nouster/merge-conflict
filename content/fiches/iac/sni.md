---
mot: SNI
titre: "SNI"
niveau: 3
voir_aussi: [SSH, CLOUD]
docs:
  - titre: "CloudFront – SNI ou adresse IP dédiée"
    url: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-https-dedicated-ip-or-sni.html
defis:
  - affirmation: "Avec SNI, il faut une adresse IP par certificat."
    reponse: faux
    explication: "Le nom annoncé permet de choisir le certificat sur une même IP."
    phrase: "Payer une IP dédiée sans besoin : SNI suffit pour les clients actuels."
  - affirmation: "SNI est envoyé par le client au début de la connexion TLS."
    reponse: vrai
    explication: "Le serveur choisit ainsi le bon certificat."
    phrase: "Le client annonce le nom, le serveur choisit."
---

## Définition

**SNI** est l'extension TLS par laquelle le client **annonce le nom du serveur** visé. Plusieurs sites sécurisés peuvent ainsi partager une adresse IP.

## Analogie

Dire à l'accueil d'un immeuble quelle société on vient voir.

## En pratique

```bash
# -servername envoie le nom par SNI
openssl s_client -connect example.com:443 -servername example.com
```

## Pièges courants

- Payer une IP dédiée sans besoin : SNI suffit pour les clients actuels.
- Tester sans le nom et recevoir un autre certificat.

## À retenir

- Le client annonce le nom, le serveur choisit.
- Une IP, plusieurs certificats.
