---
mot: LISTENER
titre: Event listener
niveau: 3
voir_aussi: [STARTUP, RUNNER, CYCLE]
docs:
  - titre: Spring Boot – Application Events and Listeners
    url: https://docs.spring.io/spring-boot/reference/features/spring-application.html#features.spring-application.application-events-and-listeners
defis:
  - affirmation: "Un listener d'événement est appelé à intervalles réguliers."
    reponse: faux
    explication: "Il est appelé quand l'événement qu'il attend est publié."
    phrase: "Y mettre un traitement bloquant : il retarde les autres listeners."
  - affirmation: "`@EventListener` peut réagir à `ApplicationReadyEvent`."
    reponse: vrai
    explication: "C'est l'événement de fin de démarrage."
    phrase: "Réagit à un événement publié."
---

## Définition

Un **listener** est un **bean ou une méthode qui réagit à un événement** publié par le conteneur ou par ton code : fin de démarrage, fermeture, événement métier. `@EventListener` suffit.

## Analogie

Une sonnette : tu n'as pas à surveiller la porte, tu réagis quand elle sonne.

## En Java

```java
@Component
class Bienvenue {
    @EventListener(ApplicationReadyEvent.class)
    void pret() { System.out.println("Prêt !"); }
}
```

## Pièges courants

- Y mettre un traitement bloquant : il retarde les autres listeners.
- Oublier que les événements arrivent dans un ordre précis au démarrage.

## À retenir

- Réagit à un événement publié.
- Les événements de démarrage ont un ordre fixe.
