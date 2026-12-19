---
mot: CONTEXTE
titre: Contexte
niveau: 1
voir_aussi: [BEAN, SPRING, SCAN]
docs:
  - titre: Spring Framework – ApplicationContext
    url: https://docs.spring.io/spring-framework/reference/core/beans/introduction.html
defis:
  - affirmation: "Le contexte disparaît dès que le `main` a démarré l'application."
    reponse: faux
    explication: "Il vit tant que l'application tourne."
    phrase: "Le confondre avec une classe : c'est un objet, créé au démarrage."
  - affirmation: "Le contexte contient les beans créés."
    reponse: vrai
    explication: "C'est le registre du conteneur."
    phrase: "Registre des beans, vivant tant que l'application tourne."
---

## Définition

Le **contexte** est le **registre vivant du conteneur** : il contient les beans créés et sait les fournir. Il naît au démarrage et disparaît à l'arrêt.

## Analogie

Le casier de l'équipe : tout le matériel y est rangé, chacun vient le chercher.

## En Java

```java
ConfigurableApplicationContext ctx =
    SpringApplication.run(DemoApplication.class, args);
Horloge h = ctx.getBean(Horloge.class);   // on réclame un bean
```

## Pièges courants

- Le confondre avec une classe : c'est un objet, créé au démarrage.
- L'appeler partout à la main : on laisse plutôt le conteneur injecter.

## À retenir

- Registre des beans, vivant tant que l'application tourne.
- On l'interroge rarement à la main.
