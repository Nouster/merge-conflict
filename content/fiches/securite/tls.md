---
mot: TLS
titre: TLS
niveau: 1
voir_aussi: [HTTPS, CERTIFICAT, CHIFFRER]
docs:
  - titre: MDN – Transport Layer Security (TLS)
    url: https://developer.mozilla.org/fr/docs/Glossary/TLS
defis:
  - affirmation: "SSL et TLS sont deux protocoles actuels équivalents."
    reponse: faux
    explication: "SSL est abandonné depuis 2015 ; on n'utilise plus que TLS 1.2 et 1.3."
    phrase: "Croire que SSL est encore utilisé : il est abandonné ; on dit « certificat SSL » par habitude."
  - affirmation: "TLS protège aussi d'autres protocoles que HTTP."
    reponse: vrai
    explication: "Les e-mails ou les bases de données l'utilisent aussi."
    phrase: "TLS chiffre aussi les e-mails, les bases de données…"
---

## Définition

**TLS** (Transport Layer Security) est le protocole qui **chiffre** une connexion et vérifie l'identité du serveur grâce à son certificat. C'est lui qui fait le S de HTTPS ; on utilise aujourd'hui TLS 1.2 et 1.3.

## Analogie

L'enveloppe scellée et le tampon officiel : elle cache le contenu, le tampon prouve l'expéditeur.

## En pratique

```bash
# Voir la version de TLS et le certificat présentés par un site
openssl s_client -connect www.exemple.fr:443 -brief < /dev/null
```

## Pièges courants

- Croire que SSL est encore utilisé : il est abandonné ; on dit « certificat SSL » par habitude.
- Garder TLS 1.0 ou 1.1 activés pour de vieux clients : ces versions ont des failles connues.

## À retenir

- Le S de HTTPS.
- TLS chiffre aussi les e-mails, les bases de données…
- TLS 1.2 et 1.3 seulement.
