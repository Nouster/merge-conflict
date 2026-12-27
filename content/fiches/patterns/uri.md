---
mot: "URI"
titre: "URI"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "`urn:isbn:123` est une URI sans adresse."
    reponse: vrai
    explication: "Pas une URL."
    phrase: "Toute URL est une URI."
  - affirmation: "Toute URI est une URL."
    reponse: faux
    explication: "Non."
    phrase: "Confondre URI et URL."
---

## Définition

Une **URI** **identifie** une ressource ; une URL la localise en plus.

## Analogie

Un nom et une adresse.

## En Java

```java
class Ids {
    java.net.URI isbn = java.net.URI.create("urn:isbn:123");   // identifiant
}
```

## Pièges courants

- Confondre URI et URL.
- Ne pas encoder.

## À retenir

- Toute URL est une URI.
- L'inverse est faux.
