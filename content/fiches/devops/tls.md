---
mot: TLS
titre: "TLS"
niveau: 1
voir_aussi: [REMOTE, STOP, DOMAIN]
docs:
  - titre: "MDN – TLS"
    url: https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security
defis:
  - affirmation: "TLS vérifie l'identité du serveur par un certificat."
    reponse: vrai
    explication: "**TLS** chiffre une communication et vérifie l'identité du serveur grâce à un certificat."
    phrase: "Successeur de SSL."
  - affirmation: "Désactiver la vérification du certificat ne change rien."
    reponse: faux
    explication: "Désactiver la vérification du certificat annule la protection."
    phrase: "SSL n'est plus sûr : on parle encore de SSL, mais c'est TLS qu'il faut."
---

## Définition

**TLS** chiffre une communication et vérifie l'identité du serveur grâce à un certificat.

## Analogie

Une enveloppe scellée avec une pièce d'identité.

## En pratique

```bash
openssl s_client -connect example.com:443 < /dev/null
```

## Pièges courants

- SSL n'est plus sûr : on parle encore de SSL, mais c'est TLS qu'il faut.
- Désactiver la vérification du certificat annule la protection.

## À retenir

- Successeur de SSL.
- Repose sur des certificats.
