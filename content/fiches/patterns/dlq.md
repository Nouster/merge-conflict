---
mot: "DLQ"
titre: "DLQ"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Elle évite qu'un message empoisonné bloque la file."
    reponse: vrai
    explication: "Il est mis de côté."
    phrase: "Surveiller."
  - affirmation: "La DLQ supprime les messages."
    reponse: faux
    explication: "Elle les garde."
    phrase: "Ne jamais la lire."
---

## Définition

La **file des lettres mortes** reçoit les messages **non traitables**.

## Analogie

La corbeille des courriers non distribuables.

## En Java

```java
record Dead(String body, int attempts) { }
```

## Pièges courants

- Ne jamais la lire.
- Reprendre sans limite.

## À retenir

- Surveiller.
- Rejouer après correction.
