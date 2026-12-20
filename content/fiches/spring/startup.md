---
mot: STARTUP
titre: Démarrage
niveau: 3
voir_aussi: [EAGER, RUNNER, LISTENER]
docs:
  - titre: Spring Boot – SpringApplication
    url: https://docs.spring.io/spring-boot/reference/features/spring-application.html
defis:
  - affirmation: "Le temps de démarrage ne dépend pas du nombre de beans."
    reponse: faux
    explication: "Il croît avec le nombre de beans et leur initialisation."
    phrase: "Mettre un traitement long dans un bean singleton : il retarde l'ouverture."
  - affirmation: "`Started DemoApplication in 1.9 seconds` marque la fin du démarrage."
    reponse: vrai
    explication: "Le conteneur est prêt."
    phrase: "Les singletons sont créés avant l'ouverture."
---

## Définition

Le **démarrage** est le temps qui sépare `run(...)` de la ligne « Started … in n seconds » : le conteneur lit la configuration, crée ses singletons, puis lance le serveur.

## Analogie

L'ouverture d'un magasin : on allume, on installe les rayons, puis on retourne le panneau.

## En pratique

```properties
# réduit le démarrage ; les erreurs de bean apparaissent plus tard
spring.main.lazy-initialization=true
```

## Pièges courants

- Mettre un traitement long dans un bean singleton : il retarde l'ouverture.
- Passer en lazy sans mesurer : un bean cassé n'apparaît qu'au premier appel.

## À retenir

- Les singletons sont créés avant l'ouverture.
- Mesurer avant d'optimiser.
