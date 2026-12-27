---
mot: HTTPS
titre: "HTTPS"
niveau: 1
voir_aussi: [LOCAL, REMOTE, STOP]
docs:
  - titre: "MDN – HTTPS"
    url: https://developer.mozilla.org/en-US/docs/Glossary/HTTPS
defis:
  - affirmation: "HTTPS chiffre les échanges avec TLS."
    reponse: vrai
    explication: "Il protège le contenu et authentifie le serveur."
    phrase: "HTTP sur TLS."
  - affirmation: "Le cadenas garantit que le site est honnête."
    reponse: faux
    explication: "Un certificat expiré bloque les visiteurs."
    phrase: "Le cadenas ne dit pas que le site est honnête : il dit que la liaison est chiffrée."
---

## Définition

**HTTPS** est HTTP chiffré par TLS. Il protège le contenu et authentifie le serveur.

## Analogie

Une lettre scellée remise à la bonne personne.

## En pratique

```bash
curl -I https://example.com   # en-têtes seuls
```

## Pièges courants

- Le cadenas ne dit pas que le site est honnête : il dit que la liaison est chiffrée.
- Un certificat expiré bloque les visiteurs.

## À retenir

- HTTP sur TLS.
- Le certificat se renouvelle.
