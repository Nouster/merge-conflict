---
mot: PARAM
titre: "Paramètre d'URL"
niveau: 2
voir_aussi: ["FILTER", "LOB"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Dans /clients?page=2, page est un paramètre d'URL."
    reponse: vrai
    explication: "Il suit le point d'interrogation."
    phrase: "Après le ?"
  - affirmation: "Dans /clients/2, le 2 est un paramètre d'URL."
    reponse: faux
    explication: "C'est un segment du chemin, pas un paramètre."
    phrase: "Le confondre avec la variable de chemin : le paramètre vient après le `?`."
---

## Définition

Un **paramètre d'URL** est une valeur ajoutée après `?` dans l'adresse, comme `?page=2`.

## Analogie

Comme une option cochée sur un formulaire, qui change le résultat sans changer de page.

## En Java

```java
@GetMapping("/clients")
public String liste(@RequestParam int page) { // lit ?page=2
    return "ok";
}
```

## Pièges courants

- Le confondre avec la variable de chemin : le paramètre vient après le `?`.
- Oublier de le fournir : sans valeur par défaut, la réponse est 400.

## À retenir

- Après le ?
- Contrairement au segment de chemin, il peut être absent
