---
mot: PROTOTYPE
titre: Prototype
niveau: 2
voir_aussi: [SCOPE, SINGLETON, FACTORY]
docs:
  - titre: Spring Framework – The Prototype Scope
    url: https://docs.spring.io/spring-framework/reference/core/beans/factory-scopes.html#beans-factory-scopes-prototype
defis:
  - affirmation: "Spring appelle la méthode de destruction d'un bean prototype à la fermeture du contexte."
    reponse: faux
    explication: "Le conteneur ne suit pas le bean après sa remise : il ne le détruit pas."
    phrase: "Compter sur Spring pour appeler la destruction d'un prototype : il ne le fait pas."
  - affirmation: "Un bean prototype est recréé à chaque fois qu'on le demande au conteneur."
    reponse: vrai
    explication: "C'est sa définition."
    phrase: "Une instance neuve par demande."
---

## Définition

Un bean **prototype** est **recréé à chaque demande** : chaque injection ou chaque `getBean` donne une instance neuve. Le conteneur le fabrique, puis ne s'en occupe plus.

## Analogie

Un moule à gaufres : à chaque commande, une gaufre neuve ; le restaurant ne la reprend pas après.

## En Java

```java
@Bean
@Scope("prototype")
Ticket ticket() { return new Ticket(); }   // un nouveau ticket à chaque appel
```

## Pièges courants

- Compter sur Spring pour appeler la destruction d'un prototype : il ne le fait pas.
- Injecter un prototype dans un singleton en pensant en recevoir un neuf à chaque appel : il n'est créé qu'une fois.

## À retenir

- Une instance neuve par demande.
- Dans un singleton, un prototype injecté ne change plus.
