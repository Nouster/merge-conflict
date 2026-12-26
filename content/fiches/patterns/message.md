---
mot: "MESSAGE"
titre: "Message"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un message doit suffire à être traité."
    reponse: vrai
    explication: "Sans appel retour."
    phrase: "Autonome."
  - affirmation: "Un message est toujours reçu une seule fois."
    reponse: faux
    explication: "Des doublons existent."
    phrase: "Message ambigu sans identifiant."
---

## Définition

Un **message** est une **unité d'information** envoyée entre composants.

## Analogie

Une lettre.

## En Java

```java
record Message2(String id, String body) { }
```

## Pièges courants

- Message ambigu sans identifiant.
- Contenu énorme.

## À retenir

- Autonome.
- Versionné.
