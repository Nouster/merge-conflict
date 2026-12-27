---
mot: GOAL
titre: "Goal (Maven)"
niveau: 3
voir_aussi: ["PHASES", "DEPLOY"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "Un goal peut être lancé seul, sans tout le cycle de vie."
    reponse: vrai
    explication: "On peut appeler plugin:goal directement."
    phrase: "plugin:goal désigne une tâche"
  - affirmation: "Un goal est forcément une étape du cycle de vie."
    reponse: faux
    explication: "Les étapes regroupent des goals, pas l'inverse."
    phrase: "Un goal est une étape du cycle"
---

## Définition

Tâche **nommée** exposée par un plugin Maven, appelable seule ou rattachée à une étape du cycle de vie. Sa forme est `plugin:goal`.

## Analogie

Une commande précise dans un menu, plutôt que le repas complet.

## En pratique

```bash
# exécute uniquement le goal run du plugin Spring Boot
mvn spring-boot:run
```

## Pièges courants

- Un goal est une étape du cycle
- Un goal s'appelle toujours avec le cycle complet

## À retenir

- plugin:goal désigne une tâche
- Un goal peut être rattaché à une étape
