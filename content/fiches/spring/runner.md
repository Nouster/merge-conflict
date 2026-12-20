---
mot: RUNNER
titre: CommandLineRunner
niveau: 3
voir_aussi: [STARTUP, LISTENER, APPLICATION]
docs:
  - titre: Spring Boot – Using the ApplicationRunner or CommandLineRunner
    url: https://docs.spring.io/spring-boot/reference/features/spring-application.html#features.spring-application.command-line-runner
defis:
  - affirmation: "Un CommandLineRunner s'exécute avant la création du contexte."
    reponse: faux
    explication: "Il s'exécute juste après, quand le contexte est prêt."
    phrase: "Y faire un traitement très long : l'application reste « en démarrage »."
  - affirmation: "Un runner reçoit les arguments de la ligne de commande."
    reponse: vrai
    explication: "Sous forme de tableau de chaînes."
    phrase: "Une fois, après le démarrage."
---

## Définition

Un **runner** (`CommandLineRunner`) est un **bean dont la méthode `run(args)` s'exécute une fois, juste après le démarrage**, quand le contexte est prêt. Pratique pour charger des données ou lancer un traitement.

## Analogie

Le premier client qu'on sert en ouvrant le magasin : on s'en occupe avant que la file se forme.

## En Java

```java
@Bean
CommandLineRunner init(ChatRepo repo) {
    return args -> repo.save(new Chat("Felix"));      // une fois, après le démarrage
}
```

## Pièges courants

- Y faire un traitement très long : l'application reste « en démarrage ».
- Compter sur lui pour du code répété : il ne s'exécute qu'une fois.

## À retenir

- Une fois, après le démarrage.
- `ApplicationRunner` reçoit des arguments déjà analysés.
