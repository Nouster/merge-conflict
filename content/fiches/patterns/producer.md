---
mot: "PRODUCER"
titre: "Producteur"
niveau: 3
voir_aussi: ["METHOD", "PROVIDER", "SHALLOW"]
docs:
  - titre: "Refactoring.Guru – Patrons de création"
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "`put` bloque quand la file est pleine."
    reponse: vrai
    explication: "Contre-pression."
    phrase: "File bornée."
  - affirmation: "Une file bornée perd toujours les messages."
    reponse: faux
    explication: "`put` attend."
    phrase: "File sans limite."
---

## Définition

Un **producteur** **envoie** des données dans une file.

## Analogie

Le boulanger qui remplit le présentoir.

## En Java

```java
class Prod { java.util.concurrent.BlockingQueue<String> q = new java.util.concurrent.ArrayBlockingQueue<>(10); void send(String s) throws InterruptedException { q.put(s); } }
```

## Pièges courants

- File sans limite.
- Ignorer les échecs d'envoi.

## À retenir

- File bornée.
- Accusés.
