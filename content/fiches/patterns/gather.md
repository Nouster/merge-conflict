---
mot: "GATHER"
titre: "Rassemblement"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Décider quoi faire des réponses absentes fait partie du patron."
    reponse: vrai
    explication: "Résultat partiel."
    phrase: "Délai."
  - affirmation: "Le rassemblement exige toujours toutes les réponses."
    reponse: faux
    explication: "Non."
    phrase: "Attendre pour toujours."
---

## Définition

**Rassembler** **combine les réponses** d'un envoi multiple.

## Analogie

Compiler les retours d'un sondage.

## En Java

```java
class Gat { int sum(java.util.List<java.util.concurrent.CompletableFuture<Integer>> f) { return f.stream().mapToInt(java.util.concurrent.CompletableFuture::join).sum(); } }
```

## Pièges courants

- Attendre pour toujours.
- Échouer au premier manque.

## À retenir

- Délai.
- Résultat partiel.
