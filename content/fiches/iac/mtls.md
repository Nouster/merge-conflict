---
mot: MTLS
titre: "mTLS"
niveau: 3
voir_aussi: [SSH, ARN]
docs:
  - titre: "AWS – Authentification mutuelle sur un ALB"
    url: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/mutual-authentication.html
defis:
  - affirmation: "Avec mTLS, seul le serveur présente un certificat."
    reponse: faux
    explication: "C'est le TLS classique : en mTLS, le client en présente un aussi."
    phrase: "Confondre TLS et mTLS."
  - affirmation: "mTLS authentifie les deux côtés d'une connexion."
    reponse: vrai
    explication: "Chacun prouve son identité avec un certificat."
    phrase: "Les deux parties se vérifient."
---

## Définition

**mTLS** (TLS mutuel) impose un **certificat des deux côtés** : le serveur vérifie aussi le client.

## Analogie

Deux agents qui se montrent chacun leur badge avant de parler.

## En pratique

```bash
curl --cert client.crt --key client.key \
     https://api.exemple.fr/
```

## Pièges courants

- Confondre TLS et mTLS.
- Laisser expirer les certificats clients sans rotation prévue.

## À retenir

- Les deux parties se vérifient.
- Certificat client et certificat serveur.
