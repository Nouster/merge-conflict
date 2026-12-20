---
mot: LAZY
titre: Lazy
niveau: 2
voir_aussi: [EAGER, BEAN, CYCLE]
docs:
  - titre: Spring Framework – Lazy-initialized Beans
    url: https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-lazy-init.html
defis:
  - affirmation: "Un bean `@Lazy` est créé au démarrage comme les autres."
    reponse: faux
    explication: "Il n'est créé qu'à son premier usage."
    phrase: "Croire qu'`@Lazy` est gratuit : une erreur de configuration se révèle tard, en production."
  - affirmation: "Une erreur de configuration dans un bean `@Lazy` peut n'apparaître qu'à son premier usage."
    reponse: vrai
    explication: "Le bean n'est construit qu'à ce moment."
    phrase: "Oublier que les singletons ordinaires sont, eux, créés au démarrage."
---

## Définition

Un bean **`@Lazy`** n'est **créé qu'à son premier usage**, pas au démarrage. Cela accélère le lancement, mais retarde la découverte des erreurs.

## Analogie

Le menu d'un restaurant : le plat n'est cuisiné que s'il est commandé, pas préparé d'avance.

## En Java

```java
@Lazy
@Component
class RapportAnnuel { }          // construit à la première injection utile
```

## Pièges courants

- Croire qu'`@Lazy` est gratuit : une erreur de configuration se révèle tard, en production.
- Oublier que les singletons ordinaires sont, eux, créés au démarrage.

## À retenir

- Créé à la demande, pas au démarrage.
- Gain au lancement, risque d'erreur tardive.
