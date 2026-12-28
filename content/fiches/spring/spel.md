---
mot: SPEL
titre: "SpEL (Spring Expression Language)"
niveau: 2
voir_aussi: ["PARAM", "FILTER"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "#{...} évalue une expression SpEL."
    reponse: vrai
    explication: "Les accolades précédées de # désignent une expression à calculer."
    phrase: "Syntaxe #{...}"
  - affirmation: "${...} est une expression SpEL complète."
    reponse: faux
    explication: "${...} lit une propriété, il ne calcule pas."
    phrase: "Confondre `#{…}` et `${…}` : le premier calcule, le second lit une propriété."
---

## Définition

**SpEL** est le langage d'expressions de Spring : `#{...}` peut calculer, appeler des beans et lire des propriétés.

## Analogie

Comme une calculatrice intégrée au formulaire, qui fait des calculs sur place.

## En Java

```java
public class Config {
    @Value("#{systemProperties['user.home']}") // expression évaluée au démarrage
    private String dossier;
}
```

## Pièges courants

- Confondre `#{…}` et `${…}` : le premier calcule, le second lit une propriété.
- Y écrire de la logique métier : elle est difficile à tester.

## À retenir

- Syntaxe #{...}
- Plus puissant que les placeholders
