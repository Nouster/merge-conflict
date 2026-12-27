---
mot: "PROCESSOR"
titre: "Processeur"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Il génère de nouveaux fichiers sans coût à l'exécution."
    reponse: vrai
    explication: "Au contraire de la réflexion."
    phrase: "Compilation."
  - affirmation: "Un processeur s'exécute à chaque requête."
    reponse: faux
    explication: "À la compilation."
    phrase: "Modifier les sources existantes."
---

## Définition

Un **annotation processor** **génère du code** à la compilation.

## Analogie

Un assistant qui prépare les formulaires.

## En Java

```java
@interface Entity2 { }
```

## Pièges courants

- Modifier les sources existantes.
- Erreurs obscures.

## À retenir

- Compilation.
- Génération.
