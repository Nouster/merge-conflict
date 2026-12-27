---
mot: "CURSOR"
titre: "Curseur"
niveau: 2
voir_aussi: ["ORIGIN", "ACCEPT", "PREDICATE"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "La pagination par curseur résiste aux insertions."
    reponse: vrai
    explication: "Mieux que l'offset."
    phrase: "Opaque pour le client."
  - affirmation: "Un curseur recompte depuis le début."
    reponse: faux
    explication: "Il reprend."
    phrase: "Exposer un numéro interne."
---

## Définition

Un **curseur** marque la **position** dans un parcours.

## Analogie

Un marque-page.

## En Java

```java
record Page(java.util.List<String> items, String cursor) { }   // reprendre après
```

## Pièges courants

- Exposer un numéro interne.
- Utiliser l'offset sur des données qui changent.

## À retenir

- Opaque pour le client.
- Stable.
