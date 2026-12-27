---
mot: "DEADLOCK"
titre: "Interblocage"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un ordre constant des verrous évite ce cycle."
    reponse: vrai
    explication: "Règle."
    phrase: "Ordre global."
  - affirmation: "Un interblocage se résout seul."
    reponse: faux
    explication: "Non."
    phrase: "Prendre les verrous en ordre différent."
---

## Définition

Un **interblocage** : deux threads **s'attendent mutuellement**.

## Analogie

Deux voitures face à face sur un pont étroit.

## En Java

```java
class Dl { final Object a = new Object(), b = new Object(); void one() { synchronized (a) { synchronized (b) { } } } }
```

## Pièges courants

- Prendre les verrous en ordre différent.
- Appeler du code inconnu sous verrou.

## À retenir

- Ordre global.
- Délais.
