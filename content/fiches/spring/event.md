---
mot: EVENT
titre: Événement
niveau: 3
voir_aussi: [LISTENER, ASYNC, SCHEDULED]
docs:
  - titre: Spring Framework – Standard and Custom Events
    url: https://docs.spring.io/spring-framework/reference/core/beans/context-introduction.html#context-functionality-events
defis:
  - affirmation: "Les écouteurs d'un événement s'exécutent toujours dans un autre thread."
    reponse: faux
    explication: "Par défaut, ils tournent dans le thread de l'émetteur."
    phrase: "Croire qu'un écouteur est asynchrone : sans `@Async`, il bloque l'émetteur."
  - affirmation: "`publishEvent(...)` appelle les `@EventListener` concernés."
    reponse: vrai
    explication: "Un événement est un objet publié dans le conteneur."
    phrase: "Diffusé à plusieurs écouteurs."
---

## Définition

Un **événement** est un **objet publié dans le conteneur** pour prévenir les autres beans qu'il s'est passé quelque chose. Les méthodes `@EventListener` concernées sont appelées, par défaut dans le thread de l'émetteur.

## Analogie

Une annonce dans un haut-parleur : celui qui parle ne sait pas qui l'écoute.

## En Java

```java
class Commandes {
    void passe() { publisher.publishEvent(new CommandePassee(42)); }

    @EventListener
    void envoieMail(CommandePassee e) { /* réagit */ }
}
```

## Pièges courants

- Croire qu'un écouteur est asynchrone : sans `@Async`, il bloque l'émetteur.
- Qu'un écouteur lance une exception : elle remonte à l'émetteur.

## À retenir

- Diffusé à plusieurs écouteurs.
- Synchrone par défaut.
