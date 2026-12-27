---
mot: MITM
titre: Man-in-the-middle
niveau: 2
voir_aussi: [TLS, HTTPS, HSTS]
docs:
  - titre: OWASP – Transport Layer Security
    url: https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html
defis:
  - affirmation: "Une attaque MITM ne permet que d'écouter."
    reponse: faux
    explication: "L'intermédiaire peut aussi modifier les échanges."
    phrase: "En position d'intermédiaire, on peut lire et modifier."
  - affirmation: "La vérification du certificat TLS protège contre le MITM."
    reponse: vrai
    explication: "L'attaquant ne peut pas prouver qu'il est le serveur."
    phrase: "Un certificat vérifié authentifie le serveur."
---

## Définition

Dans une attaque **man-in-the-middle**, l'attaquant **s'intercale entre deux parties** qui croient communiquer directement. La parade est d'**authentifier** l'autre bout, pas seulement de chiffrer.

## Analogie

Un facteur qui ouvre les lettres, les réécrit et referme l'enveloppe.

## En pratique

```bash
# Affiche la chaîne de certificats réellement reçue
openssl s_client -connect example.com:443 -servername example.com </dev/null
# Jamais en production : curl -k désactive la vérification
```

## Pièges courants

- Désactiver la vérification des certificats pour « faire marcher » un test.
- Croire que chiffrer suffit sans vérifier l'identité.

## À retenir

- En position d'intermédiaire, on peut lire et modifier.
- Un certificat vérifié authentifie le serveur.
- Chiffrer et authentifier.
- HSTS empêche le retour en HTTP clair.
