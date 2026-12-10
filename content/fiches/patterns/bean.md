---
mot: BEAN
titre: Bean (Spring)
niveau: 3
voir_aussi: [SPRING, INJECTION, POJO, SINGLETON]
docs:
  - titre: Spring – Introduction au conteneur IoC
    url: https://docs.spring.io/spring-framework/reference/core/beans/introduction.html
defis:
  - affirmation: "Un bean Spring est forcément une classe spéciale qui hérite d'une classe Spring."
    reponse: faux
    explication: "C'est souvent un simple POJO, déclaré au conteneur."
    phrase: "Un bean est souvent un simple POJO géré par le conteneur."
  - affirmation: "Par défaut, Spring crée une seule instance de chaque bean."
    reponse: vrai
    explication: "La portée « singleton », sans le patron Singleton."
    phrase: "Par défaut, Spring crée une seule instance de chaque bean."
---

## Définition

Dans Spring, un **bean** est un objet **créé et géré par le conteneur** : Spring l'instancie, lui injecte ses dépendances et le fournit à qui en a besoin. Par défaut, il n'en crée **qu'une instance**, sans que la classe soit un Singleton.

## Analogie

Les outils d'un atelier partagé : l'atelier les achète et les range, chacun les emprunte sans les fabriquer.

## En Java

```java
// Avec Spring, on annoterait cette classe @Service (ou on la déclarerait avec @Bean) :
// le conteneur la crée une fois et l'injecte partout où elle est demandée.
class ServiceMeteo {
    int temperature(String ville) { return 12; }
}

class Accueil {
    private final ServiceMeteo meteo;
    Accueil(ServiceMeteo meteo) { this.meteo = meteo; }   // Spring passe le bean ici
}
```

## Pièges courants

- Croire qu'un bean doit hériter d'une classe Spring.
- Mettre un état modifiable dans un bean partagé : toutes les requêtes le voient.

## À retenir

- Un bean est souvent un simple POJO géré par le conteneur.
- Par défaut, Spring crée une seule instance de chaque bean.
