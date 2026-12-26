---
mot: CERT
titre: "Certificat"
niveau: 2
voir_aussi: [MASKED, ENDPOINT, STATEFUL]
docs:
  - titre: "MDN – Certificat"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Digital_certificate
defis:
  - affirmation: "Un certificat contient une clé publique."
    reponse: vrai
    explication: "Un **certificat** lie un nom de domaine à une clé publique, sous la signature d'une autorité."
    phrase: "Prouve l'identité."
  - affirmation: "Le certificat doit rester secret."
    reponse: faux
    explication: "Un certificat expiré coupe l'accès du jour au lendemain."
    phrase: "Le certificat est public : c'est la clé privée qu'il faut garder."
---

## Définition

Un **certificat** lie un nom de domaine à une clé publique, sous la signature d'une autorité.

## Analogie

La carte d'identité du serveur.

## En pratique

```bash
openssl x509 -in tls.crt -noout -enddate
```

## Pièges courants

- Le certificat est public : c'est la clé privée qu'il faut garder.
- Un certificat expiré coupe l'accès du jour au lendemain.

## À retenir

- Prouve l'identité.
- Se renouvelle.
