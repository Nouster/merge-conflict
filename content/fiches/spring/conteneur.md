---
mot: CONTENEUR
titre: Conteneur
niveau: 2
voir_aussi: [BEAN, CONTEXTE, IOC]
docs:
  - titre: Spring Framework – The IoC Container
    url: https://docs.spring.io/spring-framework/reference/core/beans/introduction.html
defis:
  - affirmation: "Le conteneur Spring est un conteneur Docker qui exécute l'application."
    reponse: faux
    explication: "C'est un composant de la bibliothèque Spring, rien à voir avec Docker."
    phrase: "Le confondre avec un conteneur Docker : le mot n'a aucun lien ici."
  - affirmation: "Le conteneur crée les beans, les relie entre eux et gère leur cycle de vie."
    reponse: vrai
    explication: "C'est son rôle."
    phrase: "Il crée et relie les beans."
---

## Définition

Le **conteneur** Spring est le **cœur du framework** : il lit la configuration, crée les beans, les relie entre eux et gère leur vie jusqu'à la fermeture. `ApplicationContext` en est le visage.

## Analogie

Le chef d'orchestre : il ne joue d'aucun instrument, mais il dit qui joue quand et avec qui.

## En Java

```java
var ctx = SpringApplication.run(DemoApplication.class, args);   // démarre le conteneur
Chat chat = ctx.getBean(Chat.class);
```

## Pièges courants

- Le confondre avec un conteneur Docker : le mot n'a aucun lien ici.
- Croire que le conteneur est un objet de l'application : c'est elle qui vit dedans.

## À retenir

- Il crée et relie les beans.
- Il gère leur vie, de la création à la destruction.
