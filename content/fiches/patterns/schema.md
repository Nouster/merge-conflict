---
mot: "SCHEMA"
titre: "Schéma"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Ajouter un champ optionnel reste compatible."
    reponse: vrai
    explication: "Lecteurs tolérants."
    phrase: "Compatibilité."
  - affirmation: "Renommer un champ est toujours compatible."
    reponse: faux
    explication: "Non."
    phrase: "Casser la compatibilité."
---

## Définition

Un **schéma** décrit la **structure des données**.

## Analogie

Le gabarit d'un formulaire.

## En Java

```java
record V3(String id, String name) { }   // schéma du message
```

## Pièges courants

- Casser la compatibilité.
- Schéma non versionné.

## À retenir

- Compatibilité.
- Versionner.
