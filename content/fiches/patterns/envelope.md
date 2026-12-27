---
mot: "ENVELOPE"
titre: "Enveloppe"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un identifiant de message permet de dédoublonner."
    reponse: vrai
    explication: "Côté consommateur."
    phrase: "Identifiant unique."
  - affirmation: "L'enveloppe remplace le contenu."
    reponse: faux
    explication: "Elle l'entoure."
    phrase: "Mêler métadonnées et métier."
---

## Définition

L'**enveloppe** porte les **métadonnées** autour du message.

## Analogie

L'enveloppe d'une lettre.

## En Java

```java
record Envelope(String id, String traceId, String payload) { }
```

## Pièges courants

- Mêler métadonnées et métier.
- Sans identifiant.

## À retenir

- Identifiant unique.
- Corrélation.
