---
mot: "APP"
titre: "Application"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "La classe d'entrée assemble les composants."
    reponse: vrai
    explication: "Composition root."
    phrase: "Point d'entrée."
  - affirmation: "L'application entière doit tenir dans une classe."
    reponse: faux
    explication: "Non."
    phrase: "Tout mettre dans `main`."
---

## Définition

Une **application** est un **programme complet** pour un usage.

## Analogie

Un outil fini.

## En Java

```java
class App { public static void main(String[] args) { } }
```

## Pièges courants

- Tout mettre dans `main`.
- Configuration en dur.

## À retenir

- Point d'entrée.
- Modules.
