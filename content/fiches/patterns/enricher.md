---
mot: "ENRICHER"
titre: "Enrichisseur"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "L'enrichisseur interroge une source puis complète le message."
    reponse: vrai
    explication: "Étape du flux."
    phrase: "Ajoute, ne remplace."
  - affirmation: "Il supprime des champs."
    reponse: faux
    explication: "Il ajoute."
    phrase: "Appels lents sans cache."
---

## Définition

L'**enrichisseur** **ajoute des données** à un message.

## Analogie

Ajouter une note sur un dossier.

## En Java

```java
record Msg(long customerId, String name) { }
class Enrich { Msg add(long id) { return new Msg(id, "Ana"); } }
```

## Pièges courants

- Appels lents sans cache.
- Modifier les données d'origine.

## À retenir

- Ajoute, ne remplace.
- Cacher si possible.
