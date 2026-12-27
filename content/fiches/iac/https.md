---
mot: HTTPS
titre: HTTPS
niveau: 1
voir_aussi: [TLS, DNS, DOMAIN]
docs:
  - titre: RFC 9110 – Le schéma https
    url: https://www.rfc-editor.org/rfc/rfc9110.html#name-https-uri-scheme
defis:
  - affirmation: "Le cadenas HTTPS prouve que le site est digne de confiance."
    reponse: faux
    explication: "Il prouve seulement que la liaison est chiffrée avec ce nom."
    phrase: "Se fier au seul cadenas : un site frauduleux peut aussi utiliser HTTPS."
  - affirmation: "HTTPS utilise le port 443 par défaut."
    reponse: vrai
    explication: "HTTP utilise le 80."
    phrase: "HTTPS : HTTP protégé par TLS, port 443."
---

## Définition

**HTTPS** est le protocole web **HTTP protégé par TLS** : les échanges sont **chiffrés** et le serveur présente un **certificat**.

## Analogie

Une conversation dans une cabine fermée, avec un interlocuteur qui montre sa carte.

## En pratique

```bash
# n'affiche que les en-têtes, en HTTPS
curl -I https://exemple.fr
```

## Pièges courants

- Se fier au seul cadenas : un site frauduleux peut aussi utiliser HTTPS.
- Désactiver la vérification du certificat avec `curl -k` en production.

## À retenir

- HTTPS : HTTP protégé par TLS, port 443.
- HTTP seul circule en clair.
