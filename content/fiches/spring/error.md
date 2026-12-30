---
mot: ERROR
titre: "Error"
niveau: 1
voir_aussi: ["LOGS", "CALL"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Une Error Java signale un problème grave, comme une panne de la JVM."
    reponse: vrai
    explication: "Elle dérive de Throwable, comme les exceptions."
    phrase: "Error signale un problème grave"
  - affirmation: "Une Error Java est un avertissement sans conséquence."
    reponse: faux
    explication: "Elle signale un problème grave."
    phrase: "Error signale un problème grave"
---

## Définition

Problème **grave** signalé par la JVM, souvent impossible à rattraper proprement.

## Analogie

Comme une panne de courant : on ne réussit pas à la contourner dans le programme.

## En Java

```java
public void verifier() {
    throw new IllegalStateException(); // échec signalé
}
```

## Pièges courants

- Attraper une `Error` comme une `Exception` : le programme ne peut en général pas s'en remettre.
- L'ignorer : `OutOfMemoryError` signale un état grave.

## À retenir

- Error signale un problème grave
- Ne pas la capturer à la légère
