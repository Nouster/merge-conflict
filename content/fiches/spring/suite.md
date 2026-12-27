---
mot: SUITE
titre: "Suite de tests"
niveau: 2
voir_aussi: ["DISABLED", "NESTED"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "@SelectClasses désigne les classes à inclure."
    reponse: vrai
    explication: "Elles sont lancées dans la même exécution."
    phrase: "Groupe de classes de test"
  - affirmation: "Une suite ne peut contenir qu'une seule classe."
    reponse: faux
    explication: "Elle regroupe plusieurs classes de test."
    phrase: "Une suite de tests remplace les tests unitaires."
---

## Définition

Une **suite** de tests regroupe plusieurs classes de test pour les lancer ensemble, par exemple avec `@Suite` en JUnit 5.

## Analogie

Comme une programmation de films enchaînés plutôt qu'un seul film.

## En Java

```java
@Suite // regroupe ces classes de test
@SelectClasses({ClientTest.class, PanierTest.class})
public class TousLesTests {}
```

## Pièges courants

- Une suite de tests remplace les tests unitaires.
- Une suite lance les tests en parallèle par défaut.

## À retenir

- Groupe de classes de test
- Lancée comme un seul ensemble
