---
mot: "ADAPTERS"
titre: "Adaptateurs"
niveau: 2
voir_aussi: ["VALUE", "TIMEOUT", "BREAKER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Le cœur ne connaît que les ports."
    reponse: vrai
    explication: "Les adaptateurs s'y conforment."
    phrase: "Un par technologie."
  - affirmation: "Les ports dépendent des adaptateurs."
    reponse: faux
    explication: "C'est l'inverse."
    phrase: "Faire dépendre le cœur d'un adaptateur."
---

## Définition

Les **adaptateurs** branchent une **technologie** sur les **ports** du cœur métier.

## Analogie

Des fiches différentes sur les mêmes prises.

## En Java

```java
interface Repo { void save(String s); }   // port
class SqlRepo implements Repo { public void save(String s) { } }   // adaptateur
```

## Pièges courants

- Faire dépendre le cœur d'un adaptateur.
- Y mettre des règles métier.

## À retenir

- Un par technologie.
- Interchangeables.
