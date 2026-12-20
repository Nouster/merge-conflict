---
mot: FACTORY
titre: Factory
niveau: 2
voir_aussi: [BEAN, CONFIGURATION, CONTEXTE]
docs:
  - titre: Spring Framework – The IoC Container
    url: https://docs.spring.io/spring-framework/reference/core/beans/introduction.html
defis:
  - affirmation: "Le `ApplicationContext` est plus simple que la `BeanFactory` et lui retire des fonctions."
    reponse: faux
    explication: "Il l'étend et lui en ajoute : événements, messages, profils."
    phrase: "Utiliser la `BeanFactory` seule dans une appli moderne : `ApplicationContext` fait la même chose et plus."
  - affirmation: "La `BeanFactory` est l'interface racine du conteneur : elle fournit les beans par nom ou type."
    reponse: vrai
    explication: "C'est sa mission minimale."
    phrase: "Fabrique d'objets, ici les beans."
---

## Définition

Une **factory** est **un objet ou une méthode dont la mission est de fabriquer d'autres objets**. En Spring, la `BeanFactory` est l'interface racine du conteneur : elle fournit les beans à la demande.

## Analogie

Une usine de jouets : on commande « un camion », elle le fabrique ; on n'a pas à connaître la chaîne de montage.

## En Java

```java
// BeanFactory : le conteneur le plus simple
Chat chat = beanFactory.getBean(Chat.class);
```

## Pièges courants

- Utiliser la `BeanFactory` seule dans une appli moderne : `ApplicationContext` fait la même chose et plus.
- Croire qu'une factory remplace `new` partout : elle n'est utile que quand la fabrication est complexe.

## À retenir

- Fabrique d'objets, ici les beans.
- Le conteneur en est une, étendue par `ApplicationContext`.
