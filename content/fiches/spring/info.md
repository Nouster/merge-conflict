---
mot: INFO
titre: "Niveau INFO"
niveau: 1
voir_aussi: ["ROOT", "STDOUT"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "Spring Boot affiche par défaut les messages de niveau INFO."
    reponse: vrai
    explication: "Le niveau par défaut du root est INFO."
    phrase: "INFO = événements normaux"
  - affirmation: "Le niveau INFO affiche les messages de debug."
    reponse: faux
    explication: "Ces messages relèvent du niveau DEBUG."
    phrase: "Un message INFO signale forcément un problème."
---

## Définition

Niveau de log qui signale les **événements normaux** d'une application. Il se place entre DEBUG (détails) et WARN (alerte).

## Analogie

Comme le journal de bord d'un bateau qui note les étapes du trajet.

## En pratique

```properties
# niveau du logger racine
logging.level.root=INFO
```

## Pièges courants

- Un message INFO signale forcément un problème.
- INFO affiche les messages de debug.

## À retenir

- INFO = événements normaux
- C'est le niveau par défaut de Spring Boot
