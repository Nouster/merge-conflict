---
mot: SECURE
titre: Sécurisé
niveau: 1
voir_aussi: [TLS, HOST, FTP]
docs:
  - titre: "MDN – Glossaire : Contexte sécurisé"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Secure_context
defis:
  - affirmation: "localhost est considéré comme sécurisé même sans HTTPS."
    reponse: vrai
    explication: "Le navigateur traite localhost comme un contexte sécurisé pour le développement."
    phrase: "Oublier que localhost est considéré comme sécurisé même sans HTTPS."
  - affirmation: "HTTPS garantit que le contenu du site est honnête."
    reponse: faux
    explication: "HTTPS garantit le chiffrement et l'identité du domaine, pas la bonne foi du contenu."
    phrase: "Croire qu'HTTPS garantit que le site est honnête : il garantit le chiffrement et l'identité du domaine."
---

## Définition

Une connexion **sécurisée** est chiffrée et vérifie l'identité du serveur, comme avec HTTPS. Le navigateur réserve certaines API, comme la géolocalisation, à ce **contexte sécurisé** (secure context).

## Analogie

Une conversation dans une pièce insonorisée : seuls les interlocuteurs entendent.

## En pratique

```javascript
if (window.isSecureContext) {
  navigator.geolocation.getCurrentPosition(console.log);
}
```

## Pièges courants

- Croire qu'HTTPS garantit que le site est honnête : il garantit le chiffrement et l'identité du domaine.
- Oublier que localhost est considéré comme sécurisé même sans HTTPS.

## À retenir

- Sécurisé = chiffré et identité du serveur vérifiée.
- window.isSecureContext indique si le contexte est sécurisé.
