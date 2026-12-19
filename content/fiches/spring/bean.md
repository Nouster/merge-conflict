---
mot: BEAN
titre: Bean
niveau: 1
voir_aussi: [CONTEXTE, COMPONENT, INJECTION]
docs:
  - titre: Spring Framework – Introduction to the Spring IoC Container and Beans
    url: https://docs.spring.io/spring-framework/reference/core/beans/introduction.html
defis:
  - affirmation: "Tout objet créé avec `new` est un bean."
    reponse: faux
    explication: "Un bean est créé et géré par le conteneur."
    phrase: "Croire que `new Horloge()` fait un bean : le conteneur ne le connaît pas."
  - affirmation: "Par défaut, il n'existe qu'un seul exemplaire de chaque bean."
    reponse: vrai
    explication: "C'est la portée singleton."
    phrase: "Un seul exemplaire par défaut."
---

## Définition

Un **bean** est un **objet créé, gardé et fourni par le conteneur Spring**. Les classes qui en ont besoin le reçoivent au lieu de le fabriquer.

## Analogie

Un outil rangé dans l'atelier commun : on l'emprunte, on ne le fabrique pas chacun de son côté.

## En Java

```java
@Component
class Horloge { }       // devient un bean au démarrage
```

## Pièges courants

- Croire que `new Horloge()` fait un bean : le conteneur ne le connaît pas.
- Oublier l'annotation : sans elle, la classe n'est pas un bean.

## À retenir

- Bean = objet géré par le conteneur.
- Un seul exemplaire par défaut.
