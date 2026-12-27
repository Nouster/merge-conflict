---
mot: CERT
titre: cert (certificat)
niveau: 1
voir_aussi: [SSH, SECRET]
docs:
  - titre: Documentation d'AWS – Certificate Manager
    url: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
defis:
  - affirmation: "Un certificat reste valable indéfiniment."
    reponse: faux
    explication: "Il a toujours une date d'expiration."
    phrase: "Oublier le renouvellement : les navigateurs rejettent un certificat expiré."
  - affirmation: "Un certificat TLS va de pair avec une clé privée."
    reponse: vrai
    explication: "Le certificat est public, la clé reste secrète."
    phrase: "Le cert se montre, la clé se cache."
---

## Définition

Un **cert** (certificat) est un fichier signé qui **prouve l'identité** d'un serveur et porte sa **clé publique**. Il permet le HTTPS.

## Analogie

Une carte d'identité délivrée par une autorité, avec une date de fin.

## En pratique

```bash
# Lire la date d'expiration
openssl x509 -in server.crt -noout -enddate
```

## Pièges courants

- Oublier le renouvellement : les navigateurs rejettent un certificat expiré.
- Committer la clé privée avec le certificat.

## À retenir

- Le cert se montre, la clé se cache.
- La clé privée reste secrète.
