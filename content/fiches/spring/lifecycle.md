---
mot: LIFECYCLE
titre: "Cycle de vie (lifecycle)"
niveau: 2
voir_aussi: ["CONTAINER", "BOOT"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "@PreDestroy s'exécute avant la destruction d'un bean singleton."
    reponse: vrai
    explication: "Le conteneur l'appelle à la fermeture."
    phrase: "Création, initialisation, destruction"
  - affirmation: "Un bean prototype est toujours détruit par Spring."
    reponse: faux
    explication: "Spring ne gère pas sa destruction."
    phrase: "Compter sur la destruction d'un prototype : Spring ne s'en occupe pas."
---

## Définition

Le **cycle de vie** d'un bean va de sa création à sa destruction, avec des callbacks comme `@PostConstruct` et `@PreDestroy`.

## Analogie

Comme la vie d'un employé : embauche, missions, puis départ.

## En Java

```java
@Component
public class Cache {
    @PostConstruct // appelé après l'injection
    public void init() {}

    @PreDestroy // appelé avant la destruction
    public void fermer() {}
}
```

## Pièges courants

- Croire qu'il finit à la création : il va jusqu'à la destruction du bean.
- Compter sur la destruction d'un prototype : Spring ne s'en occupe pas.

## À retenir

- Création, initialisation, destruction
- @PostConstruct après l'injection
