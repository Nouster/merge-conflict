---
mot: "LAZYLOAD"
titre: "Chargement paresseux"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Parcourir des relations paresseuses en boucle multiplie les requêtes."
    reponse: vrai
    explication: "N+1."
    phrase: "Charger ce qu'on utilise."
  - affirmation: "Le paresseux est toujours plus rapide."
    reponse: faux
    explication: "Non."
    phrase: "Accéder hors session."
---

## Définition

Le **chargement paresseux** ne charge une relation **qu'à l'accès**.

## Analogie

Sortir un livre seulement quand on le lit.

## En Java

```java
class Lazy2 { private java.util.List<String> items; java.util.List<String> items() { if (items == null) items = new java.util.ArrayList<>(); return items; } }
```

## Pièges courants

- Accéder hors session.
- N+1 en boucle.

## À retenir

- Charger ce qu'on utilise.
- `join fetch`.
