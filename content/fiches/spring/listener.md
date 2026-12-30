---
mot: LISTENER
titre: Écouteur d'événements (listener)
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Écouteur d'événements (listener)
  url: https://docs.spring.io/spring-framework/reference/core/beans/context-introduction.html
defis:
- affirmation: Plusieurs écouteurs peuvent réagir au même événement.
  reponse: vrai
  explication: Par défaut l'émetteur attend la fin des écouteurs.
  phrase: Par défaut l'émetteur attend la fin des écouteurs.
- affirmation: Un événement Spring est traité en tâche de fond par défaut.
  reponse: faux
  explication: Par défaut tout se passe dans le thread de l'émetteur.
  phrase: 'Croire que l''événement est traité en tâche de fond : par défaut tout se passe dans le thread de l''émetteur.'
---

## Définition

Un listener est **une méthode appelée quand un événement est publié**. L'émetteur ne connaît pas ses destinataires, ce qui découple les composants.

## Analogie

L'abonné à une alerte, prévenu sans que l'émetteur sache qui il est.

## En Java

```java
@Component
class Bienvenue {
    @EventListener // appelée à chaque événement de ce type
    void on(UserRegistered event) {
        System.out.println(event.email());
    }
}
```

## Pièges courants

- Croire que l'événement est traité en tâche de fond : par défaut tout se passe dans le thread de l'émetteur.
- Envoyer un courriel avant la validation de la transaction : utiliser @TransactionalEventListener.

## À retenir

- Par défaut l'émetteur attend la fin des écouteurs.
- L'émetteur ne connaît pas ses écouteurs.
