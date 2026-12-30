---
mot: OPTION
titre: "Option"
niveau: 1
voir_aussi: ["OPTIONAL", "USAGE"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Une option de commande peut être omise si un défaut existe."
    reponse: vrai
    explication: "Le défaut s'applique alors."
    phrase: "Une option est facultative"
  - affirmation: "Une option doit toujours être fournie pour que la commande démarre."
    reponse: faux
    explication: "Une option est facultative par nature."
    phrase: "Croire qu'il faut toutes les remplir : une option est facultative."
---

## Définition

Paramètre **facultatif** ou réglage qu'on peut activer. Un outil fournit souvent une valeur par défaut.

## Analogie

Comme un supplément qu'on choisit au restaurant, sans être obligé.

## En pratique

```properties
spring.jpa.open-in-view=false # réglage désactivé
```

## Pièges courants

- Croire qu'il faut toutes les remplir : une option est facultative.
- Ignorer sa valeur par défaut : elle s'applique quand on ne dit rien.

## À retenir

- Une option est facultative
- Une valeur par défaut existe souvent
