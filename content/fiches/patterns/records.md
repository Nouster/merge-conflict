---
mot: "RECORDS"
titre: "Records"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un record ne peut pas déclarer de champ d'instance supplémentaire."
    reponse: vrai
    explication: "Seuls ses composants."
    phrase: "Immuables."
  - affirmation: "Un record s'étend par héritage."
    reponse: faux
    explication: "Il est final."
    phrase: "Y mettre des collections modifiables."
---

## Définition

Les **records** sont des **types de données immuables** concis.

## Analogie

Des formulaires préremplis.

## En Java

```java
record Pair(int a, int b) { }
```

## Pièges courants

- Y mettre des collections modifiables.
- Leur donner un état mutable.

## À retenir

- Immuables.
- Égalité par valeur.
