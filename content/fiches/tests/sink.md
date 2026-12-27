---
mot: SINK
titre: Sink
niveau: 2
voir_aussi: [LOG, LOGGER, FAKE]
docs:
  - titre: "Apache Kafka – Connect"
    url: https://kafka.apache.org/documentation/#connect
defis:
  - affirmation: "En test, une liste en mémoire peut servir de sink."
    reponse: vrai
    explication: "On vérifie ce qui arrive."
    phrase: "En test, un collecteur en mémoire suffit."
  - affirmation: "Un sink est le point de départ d'un flux."
    reponse: faux
    explication: "C'est l'arrivée."
    phrase: "Source au départ, sink à l'arrivée."
---

## Définition

Un **sink** est le **point d'arrivée d'un flux** de données : fichier, console, base ou topic. En test, on le remplace par un collecteur en mémoire pour vérifier ce qui a été émis.

## Analogie

Le bac au bout d'un tapis roulant : on y compte ce qui est arrivé.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;
import org.junit.jupiter.api.Test;
class AlerteTest {
    @Test
    void emetUneAlerte() {
        List<String> recu = new ArrayList<>();
        Consumer<String> sink = recu::add;      // destination en mémoire
        sink.accept("stock bas");
        assertEquals(List.of("stock bas"), recu);
    }
}
```

## Pièges courants

- Faire écrire les tests dans la vraie destination.
- Oublier de vider le collecteur entre deux tests.

## À retenir

- Source au départ, sink à l'arrivée.
- En test, un collecteur en mémoire suffit.
