---
mot: ASYNC
titre: '@Async'
niveau: 3
voir_aussi: []
docs:
- titre: Documentation @Async
  url: https://docs.spring.io/spring-framework/reference/integration/scheduling.html
defis:
- affirmation: L'appelant continue sans attendre la fin de la méthode.
  reponse: vrai
  explication: L'appel doit passer par le proxy Spring pour être asynchrone.
  phrase: L'appel doit passer par le proxy Spring pour être asynchrone.
- affirmation: Un appel depuis la même classe est exécuté en asynchrone.
  reponse: faux
  explication: Passer par un autre bean pour traverser le proxy.
  phrase: 'Appeler la méthode depuis la même classe : passer par un autre bean pour traverser le proxy.'
---

## Définition

L'annotation @Async **fait exécuter une méthode sur un autre thread**, sans bloquer l'appelant. Spring l'obtient avec un proxy, activé par @EnableAsync.

## Analogie

Déposer son linge au pressing et repartir aussitôt avec un ticket.

## En Java

```java
@Async // exécutée sur un thread du pool
public CompletableFuture<String> rapport() {
    String contenu = generer();
    return CompletableFuture.completedFuture(contenu);
}
```

## Pièges courants

- Appeler la méthode depuis la même classe : passer par un autre bean pour traverser le proxy.
- Oublier @EnableAsync : sans lui la méthode s'exécute comme une autre.

## À retenir

- L'appel doit passer par le proxy Spring pour être asynchrone.
- Un type de retour CompletableFuture permet de récupérer le résultat.
