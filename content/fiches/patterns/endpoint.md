---
mot: "ENDPOINT"
titre: "Point de terminaison"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Actuator expose des endpoints qu'il faut protéger."
    reponse: vrai
    explication: "Selon la configuration."
    phrase: "Contrat clair."
  - affirmation: "Un endpoint est toujours public par nature."
    reponse: faux
    explication: "On le protège."
    phrase: "Exposer sans authentification."
---

## Définition

Un **endpoint** est une **adresse** qui expose une opération.

## Analogie

Le guichet d'une administration.

## En Java

```java
record Endpoint(String method, String path) { }
```

## Pièges courants

- Exposer sans authentification.
- Endpoints d'admin ouverts.

## À retenir

- Contrat clair.
- Sécurisé.
