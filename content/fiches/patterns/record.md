---
mot: "RECORD"
titre: "record"
niveau: 2
voir_aussi: ["VALUE", "TIMEOUT", "BREAKER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un record génère `equals` et `hashCode`."
    reponse: vrai
    explication: "Depuis ses composants."
    phrase: "Égalité par contenu."
  - affirmation: "Les champs d'un record se modifient."
    reponse: faux
    explication: "Ils sont `final`."
    phrase: "Y mettre des listes modifiables."
---

## Définition

Un **record** est une classe **compacte et immuable** pour des données.

## Analogie

Une fiche cartonnée.

## En Java

```java
record Point(int x, int y) { }   // equals, hashCode, toString fournis
```

## Pièges courants

- Y mettre des listes modifiables.
- Lui donner une identité.

## À retenir

- Égalité par contenu.
- Composants `final`.
