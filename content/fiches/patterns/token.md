---
mot: "TOKEN"
titre: "Jeton"
niveau: 3
voir_aussi: ["THROTTLE", "SNAPSHOT", "GRAMMAR"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "Un token d'accès se garde secret et expire."
    reponse: vrai
    explication: "Sinon volé."
    phrase: "Courte durée."
  - affirmation: "Un token est toujours un mot de passe."
    reponse: faux
    explication: "Il est différent."
    phrase: "Journaliser un token d'accès."
---

## Définition

Un **token** est un **jeton** : unité lexicale ou preuve d'accès.

## Analogie

Un jeton de manège.

## En Java

```java
record Token(String type, String text) { }
```

## Pièges courants

- Journaliser un token d'accès.
- Sans expiration.

## À retenir

- Courte durée.
- Secret.
