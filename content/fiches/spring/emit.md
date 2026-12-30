---
mot: EMIT
titre: "tryEmitNext"
niveau: 3
voir_aussi: ["MAXSIZE", "ONERROR"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "tryEmitNext renvoie un résultat qu'on peut vérifier."
    reponse: vrai
    explication: "L'appel indique si l'émission a réussi ou échoué."
    phrase: "Émission manuelle d'un élément"
  - affirmation: "tryEmitNext lève toujours une exception en cas d'échec."
    reponse: faux
    explication: "Il renvoie un code de résultat."
    phrase: "Ignorer le résultat de `tryEmitNext` : l'émission peut avoir échoué."
---

## Définition

Pousser un élément **à la main** dans un flux Reactor, depuis du code impératif.

## Analogie

Comme glisser un courrier dans une boîte aux lettres qu'on a soi-même ouverte.

## En Java

```java
void demo(Sinks.Many<String> sink) {
    Sinks.EmitResult r = sink.tryEmitNext("ok"); // résultat de l'émission
}
```

## Pièges courants

- Ignorer le résultat de `tryEmitNext` : l'émission peut avoir échoué.
- Émettre depuis plusieurs threads à la fois : l'émission peut être refusée.

## À retenir

- Émission manuelle d'un élément
- Vérifier le résultat renvoyé
