---
mot: ROOT
titre: "Logger racine"
niveau: 1
voir_aussi: ["INFO", "APPENDER"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "logging.level.root=WARN fixe le niveau général."
    reponse: vrai
    explication: "Les loggers sans réglage propre suivent ce niveau."
    phrase: "Niveau par défaut"
  - affirmation: "Un logger précis ignore toujours le root."
    reponse: faux
    explication: "Un logger précis peut au contraire surcharger le root."
    phrase: "Le root règle toutes les applis Java du système."
---

## Définition

Le logger **racine** est le logger parent de tous les autres ; il sert de niveau par défaut.

## Analogie

Comme le règlement général d'une école, appliqué quand aucune règle spéciale ne s'applique.

## En pratique

```properties
# niveau du logger racine à WARN
logging.level.root=WARN
```

## Pièges courants

- Le root règle toutes les applis Java du système.
- Le root est forcément en DEBUG.

## À retenir

- Niveau par défaut
- Surchargé par un logger plus précis
