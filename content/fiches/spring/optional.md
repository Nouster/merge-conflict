---
mot: OPTIONAL
titre: "Optional"
niveau: 1
voir_aussi: ["LIST", "PATCH"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Optional permet de représenter explicitement une valeur absente."
    reponse: vrai
    explication: "Le type indique que la valeur peut manquer."
    phrase: "Optional signale l'absence"
  - affirmation: "Un Optional vide est égal à null."
    reponse: faux
    explication: "Un Optional vide est un objet, distinct de null."
    phrase: "Renvoyer `null` à la place d'un `Optional` vide : on perd tout l'intérêt."
---

## Définition

Conteneur qui encapsule une valeur **possiblement absente**, pour éviter de renvoyer null.

## Analogie

Comme une boîte qui peut contenir un objet ou rester vide, bien signalée.

## En Java

```java
public Optional<String> nom(String id) {
    return Optional.empty(); // valeur absente, sans null
}
```

## Pièges courants

- Appeler `get()` sans vérifier : un `Optional` vide lève une exception.
- Renvoyer `null` à la place d'un `Optional` vide : on perd tout l'intérêt.

## À retenir

- Optional signale l'absence
- Utiliser orElse ou ifPresent
