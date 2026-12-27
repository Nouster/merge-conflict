---
mot: "APPEND"
titre: "Ajout"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "La version attendue refuse une écriture concurrente."
    reponse: vrai
    explication: "Contrôle optimiste."
    phrase: "Version attendue."
  - affirmation: "L'ajout modifie les anciens événements."
    reponse: faux
    explication: "Non."
    phrase: "Écraser des événements."
---

## Définition

**Ajouter en fin** de journal sans toucher au passé.

## Analogie

Écrire à la suite.

## En Java

```java
class Stream2 { java.util.List<String> events = new java.util.ArrayList<>(); void append(String e, int expected) { if (events.size() == expected) events.add(e); } }
```

## Pièges courants

- Écraser des événements.
- Ignorer la version.

## À retenir

- Version attendue.
- Ordre.
