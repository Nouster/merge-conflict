---
mot: UPTIME
titre: "Uptime (process.uptime)"
niveau: 3
voir_aussi: ["DOWN", "NODE"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "process.uptime donne le temps écoulé depuis le démarrage du processus."
    reponse: vrai
    explication: "C'est une mesure de durée de fonctionnement."
    phrase: "Secondes depuis le démarrage"
  - affirmation: "process.uptime est remis à zéro à chaque requête HTTP."
    reponse: faux
    explication: "Il ne repart de zéro qu'au redémarrage."
    phrase: "S'inquiéter d'un uptime court : un déploiement récent suffit à l'expliquer."
---

## Définition

Durée écoulée depuis le **démarrage** d'un processus, mesurée par Micrometer.

## Analogie

Comme le compteur d'heures d'un moteur qui n'a jamais été coupé.

## En pratique

```text
process.uptime 3612.5 # secondes depuis le démarrage
```

## Pièges courants

- Le confondre avec la disponibilité : il mesure la durée depuis le dernier démarrage.
- S'inquiéter d'un uptime court : un déploiement récent suffit à l'expliquer.

## À retenir

- Secondes depuis le démarrage
- Exposé comme métrique
