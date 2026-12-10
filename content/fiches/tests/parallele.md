---
mot: PARALLELE
titre: Tests en parallèle
niveau: 3
voir_aussi: [COURSE, RESIDU, RAPIDE]
docs:
  - titre: JUnit 5 – Exécution parallèle
    url: https://junit.org/junit5/docs/current/user-guide/#writing-tests-parallel-execution
defis:
  - affirmation: "Des tests qui passent l'un après l'autre passent forcément en parallèle."
    reponse: faux
    explication: "Ils peuvent partager un état et se gêner."
    phrase: "Des tests séquentiels peuvent se gêner en parallèle."
  - affirmation: "JUnit 5 exécute les tests en parallèle si on l'active dans sa configuration."
    reponse: vrai
    explication: "Par défaut, c'est l'un après l'autre."
    phrase: "JUnit 5 n'exécute en parallèle que si on l'active."
---

## Définition

Lancer les tests **en parallèle** accélère la suite, mais **révèle** ceux qui partagent un état : un champ `static`, une même table, un même fichier. Des tests vraiment indépendants passent dans n'importe quel ordre, même en même temps.

## Analogie

Plusieurs cuisiniers dans la même cuisine : plus rapide, à condition de ne pas se disputer la même poêle.

## En pratique

```bash
# src/test/resources/junit-platform.properties
# junit.jupiter.execution.parallel.enabled = true
# junit.jupiter.execution.parallel.mode.default = concurrent
mvn test
```

## Pièges courants

- Partager un champ `static` modifiable entre tests lancés en parallèle.
- Activer le parallélisme sans vérifier que les tests sont indépendants.

## À retenir

- Des tests séquentiels peuvent se gêner en parallèle.
- JUnit 5 n'exécute en parallèle que si on l'active.
