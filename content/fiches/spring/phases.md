---
mot: PHASES
titre: "Phases (cycle Maven)"
niveau: 3
voir_aussi: ["GOAL", "DEPLOY"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "Lancer mvn package exécute aussi compile et test."
    reponse: vrai
    explication: "Les étapes précédentes sont déclenchées dans l'ordre."
    phrase: "Une étape déclenche les précédentes"
  - affirmation: "Chaque étape Maven est indépendante des autres."
    reponse: faux
    explication: "Une étape déclenche celles qui la précèdent."
    phrase: "Lancer package ne compile pas le code"
---

## Définition

Étapes ordonnées du **cycle de vie** Maven, comme `validate`, `compile`, `test` et `package`. Lancer une étape exécute aussi toutes celles qui la précèdent.

## Analogie

Les étapes d'une recette : on ne peut pas cuire avant d'avoir mélangé.

## En pratique

```bash
# exécute validate, compile, test et package dans l'ordre
mvn package
```

## Pièges courants

- Lancer package ne compile pas le code
- Chaque étape est indépendante des autres

## À retenir

- Une étape déclenche les précédentes
- clean est un cycle séparé
