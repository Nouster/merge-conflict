---
mot: EDA
titre: EDA
niveau: 3
voir_aussi: []
docs:
- titre: martinfowler.com
  url: https://martinfowler.com/articles/201701-event-driven.html
defis:
- affirmation: Découplage par événements.
  reponse: vrai
  explication: Une architecture pilotée par les événements fait réagir des services à des faits publiés, sans appel direct..
  phrase: Découplage par événements.
- affirmation: 'Bonne idée : supposer une livraison unique.'
  reponse: faux
  explication: Les consommateurs doivent tolérer les doublons.
  phrase: 'Supposer une livraison unique : les consommateurs doivent tolérer les doublons.'
---

## Définition

Une **architecture pilotée par les événements** fait réagir des services à des faits publiés, sans appel direct.

## Analogie

Une radio : l'émetteur ignore qui écoute.

## En Java

```java
import java.util.function.Consumer;

class Caisse {
    record OrderPaid(String id) {}

    void payer(String id, Consumer<OrderPaid> bus) {
        bus.accept(new OrderPaid(id)); // l'émetteur ignore les abonnés
    }
}
```

## Pièges courants

- Supposer une livraison unique : les consommateurs doivent tolérer les doublons.
- Utiliser un événement pour attendre une réponse : un appel direct est plus clair.

## À retenir

- Découplage par événements.
- Consommateurs idempotents.
