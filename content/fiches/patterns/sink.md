---
mot: "SINK"
titre: "Puits"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un puits lent doit ralentir la source."
    reponse: vrai
    explication: "Contre-pression."
    phrase: "Fin du flux."
  - affirmation: "Le puits produit les données."
    reponse: faux
    explication: "La source."
    phrase: "Un puits qui bloque tout."
---

## Définition

Un **sink** est la **destination** d'un flux.

## Analogie

L'évier.

## En Java

```java
class Snk { java.util.List<String> sink = new java.util.ArrayList<>(); }
```

## Pièges courants

- Un puits qui bloque tout.
- Aucune gestion d'erreur.

## À retenir

- Fin du flux.
- Contre-pression.
