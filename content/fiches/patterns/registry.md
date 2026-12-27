---
mot: "REGISTRY"
titre: "Registre"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Une instance silencieuse est retirée."
    reponse: vrai
    explication: "Sinon appels perdus."
    phrase: "Battements."
  - affirmation: "Le registre ne change jamais."
    reponse: faux
    explication: "Il évolue."
    phrase: "Ne jamais retirer les mortes."
---

## Définition

Un **registre de services** liste les **instances disponibles**.

## Analogie

L'annuaire.

## En Java

```java
class Registry2 { java.util.Map<String, java.util.List<String>> instances = new java.util.HashMap<>(); }
```

## Pièges courants

- Ne jamais retirer les mortes.
- Point unique.

## À retenir

- Battements.
- Cache client.
