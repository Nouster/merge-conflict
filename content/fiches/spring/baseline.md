---
mot: BASELINE
titre: "Baseline (migrations)"
niveau: 2
voir_aussi: ["LIQUIBASE", "CONSOLE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Une baseline indique qu'une base existante est déjà à une version donnée."
    reponse: vrai
    explication: "L'outil ignore les migrations antérieures à cette version."
    phrase: "Flyway enregistre la baseline dans son historique."
  - affirmation: "Une baseline recrée toutes les tables depuis zéro."
    reponse: faux
    explication: "Elle marque seulement un état déjà présent."
    phrase: "Une baseline ne crée pas de tables : elle marque un état existant."
---

## Définition

Version de référence qui indique à l'outil de migration que la base existante **correspond déjà** à cet état.

## Analogie

Comme une photo d'état des lieux au moment de la prise en charge d'un appartement.

## En pratique

```properties
spring.flyway.baseline-on-migrate=true
spring.flyway.baseline-version=1 # état initial déjà en place
```

## Pièges courants

- Une baseline ne crée pas de tables : elle marque un état existant.
- Sans baseline, une base non vide fait échouer la première migration.

## À retenir

- Flyway enregistre la baseline dans son historique.
- Les scripts antérieurs à la baseline sont ignorés.
