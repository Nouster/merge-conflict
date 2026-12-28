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
    phrase: "Lire `INFO` comme un problème : ce niveau raconte le fonctionnement normal."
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

- Lire `INFO` comme un problème : ce niveau raconte le fonctionnement normal.
- Y chercher les messages de debug : ils sont plus bas et restent masqués.

## À retenir

- INFO = événements normaux
- C'est le niveau par défaut de Spring Boot
