---
mot: "OSGI"
titre: "OSGi"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un bundle OSGi déclare ce qu'il exporte."
    reponse: vrai
    explication: "Dans son manifeste."
    phrase: "Bundles."
  - affirmation: "OSGi impose un redémarrage à chaque module."
    reponse: faux
    explication: "Non."
    phrase: "L'utiliser pour une petite application."
---

## Définition

**OSGi** gère des **modules Java** installés et arrêtés **à chaud**.

## Analogie

Des tiroirs qu'on change sans éteindre.

## En Java

```java
interface Service { void start(); void stop(); }   // cycle de vie d'un module
```

## Pièges courants

- L'utiliser pour une petite application.
- Mal gérer les versions.

## À retenir

- Bundles.
- Cycle de vie dynamique.
