---
mot: ONERROR
titre: "onError"
niveau: 3
voir_aussi: ["EMIT", "TASK"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "Après onError, le flux ne transmet plus aucun élément."
    reponse: vrai
    explication: "L'erreur termine le flux."
    phrase: "Signal d'erreur terminal"
  - affirmation: "onError est appelée à chaque élément reçu."
    reponse: faux
    explication: "Elle n'est appelée qu'en cas d'erreur."
    phrase: "Attendre d'autres éléments ensuite : une erreur termine le flux."
---

## Définition

Méthode d'un **Subscriber** appelée quand le flux **échoue**, puis le flux se termine.

## Analogie

Comme la sonnette d'alarme d'un train : elle signale l'incident et tout s'arrête.

## En Java

```java
public void onError(Throwable e) {
    System.err.println(e.getMessage()); // flux terminé
}
```

## Pièges courants

- Attendre d'autres éléments ensuite : une erreur termine le flux.
- Oublier de la traiter : l'erreur n'est que journalisée, ou perdue.

## À retenir

- Signal d'erreur terminal
- Pas d'élément après onError
