---
mot: LAZYLOAD
titre: Chargement paresseux
niveau: 3
voir_aussi: [FETCH, RELATION, CASCADE]
docs:
  - titre: Hibernate – Fetching
    url: https://docs.jboss.org/hibernate/orm/6.4/userguide/html_single/Hibernate_User_Guide.html#fetching
defis:
  - affirmation: "Lire une relation paresseuse après la fin de la transaction réussit toujours."
    reponse: faux
    explication: "Elle lève `LazyInitializationException`."
    phrase: "Lire la relation hors transaction : `LazyInitializationException`."
  - affirmation: "Une relation `@OneToMany` n'est lue qu'au premier accès par défaut."
    reponse: vrai
    explication: "Le chargement est différé."
    phrase: "Lue au premier accès."
---

## Définition

Le **chargement paresseux** **ne lit une relation qu'au moment où on y accède**. Pratique pour éviter des lectures inutiles, mais lire hors de la session JPA lève `LazyInitializationException`.

## Analogie

Un plat dont on ne cuit l'accompagnement qu'au moment de le servir.

## En Java

```java
List<Chat> chats = proprietaire.getChats();   // pas encore lue
int n = chats.size();                         // lecture ici, dans la transaction
```

## Pièges courants

- Lire la relation hors transaction : `LazyInitializationException`.
- Boucler sur des relations paresseuses : une requête par élément (problème N+1).

## À retenir

- Lue au premier accès.
- À faire dans la transaction.
