---
mot: PHASE
titre: "Phase Maven"
niveau: 1
voir_aussi: ["BUILD", "COMPILE"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Demander la phase package de Maven exécute aussi la phase compile."
    reponse: vrai
    explication: "Les phases sont exécutées dans leur ordre."
    phrase: "Une phase entraîne les précédentes"
  - affirmation: "Maven exécute uniquement la phase demandée."
    reponse: faux
    explication: "Les phases précédentes sont toujours exécutées."
    phrase: "Une phase s'exécute seule"
---

## Définition

Étape **ordonnée** du cycle de vie Maven. Demander une phase exécute toutes celles qui la précèdent.

## Analogie

Comme les étapes d'une recette : on ne peut pas servir avant de cuire.

## En pratique

```bash
mvn package # exécute validate, compile, test puis package
```

## Pièges courants

- Une phase s'exécute seule
- L'ordre des phases n'a pas d'importance

## À retenir

- Une phase entraîne les précédentes
- L'ordre est fixe
