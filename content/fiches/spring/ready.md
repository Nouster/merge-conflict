---
mot: READY
titre: "ApplicationReadyEvent"
niveau: 3
voir_aussi: ["STARTING", "CLOUD"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "ApplicationReadyEvent est publié une fois l'application démarrée."
    reponse: vrai
    explication: "Il signale que tout le contexte est prêt."
    phrase: "Il est déclenché une fois, après le démarrage complet"
  - affirmation: "ApplicationReadyEvent est publié à chaque requête HTTP."
    reponse: faux
    explication: "Il n'est publié qu'une fois, au démarrage."
    phrase: "Croire qu'il revient à chaque requête : il est publié une fois par démarrage."
---

## Définition

Événement publié quand l'application est **complètement démarrée** et prête à servir les requêtes. Un `@EventListener` peut le recevoir.

## Analogie

Le feu vert qui annonce que le magasin ouvre ses portes.

## En Java

```java
@EventListener(ApplicationReadyEvent.class) // après le démarrage complet
public void prete() {
    log.info("Application prête");
}
```

## Pièges courants

- Le confondre avec `ApplicationStartedEvent` : `ready` vient après les runners.
- Croire qu'il revient à chaque requête : il est publié une fois par démarrage.

## À retenir

- Il est déclenché une fois, après le démarrage complet
- Pour une sonde de disponibilité, voir l'état readiness
