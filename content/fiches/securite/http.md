---
mot: HTTP
titre: "HTTP"
niveau: 1
voir_aussi: [HTTPS, TLS, URL]
docs:
  - titre: MDN – HTTPS
    url: https://developer.mozilla.org/fr/docs/Glossary/HTTPS
defis:
  - affirmation: "HTTP chiffre automatiquement les formulaires."
    reponse: faux
    explication: "Il faut HTTPS."
    phrase: "HTTP circule en clair."
  - affirmation: "Avec HTTPS, le contenu échangé est chiffré en transit."
    reponse: vrai
    explication: "TLS protège la liaison."
    phrase: "HTTPS est HTTP protégé par TLS."
---

## Définition

**HTTP** est le **protocole des échanges du web**, fait de requêtes et de réponses. Seul, il ne chiffre rien : **HTTPS** ajoute la protection TLS.

## Analogie

Des cartes postales entre le navigateur et le serveur.

## En pratique

```http
GET /index.html HTTP/1.1
Host: www.exemple.fr

HTTP/1.1 200 OK
Content-Type: text/html
```

## Pièges courants

- Envoyer un mot de passe en HTTP.
- Ne pas rediriger vers HTTPS.

## À retenir

- HTTP circule en clair.
- HTTPS est HTTP protégé par TLS.
