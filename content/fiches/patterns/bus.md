---
mot: BUS
titre: Bus d'événements
niveau: 3
voir_aussi: [PUBLIER, ABONNE, MICROSERVICE, EVENEMENT]
docs:
  - titre: Microsoft – Communication par événements entre microservices
    url: https://learn.microsoft.com/fr-fr/dotnet/architecture/microservices/multi-container-microservice-net-applications/integration-event-based-microservice-communications
defis:
  - affirmation: "Avec un bus, l'émetteur attend que tous les lecteurs aient traité le message."
    reponse: faux
    explication: "Il publie et continue."
    phrase: "L'émetteur publie et continue, sans attendre les lecteurs."
  - affirmation: "On peut ajouter un nouveau service lecteur sans modifier l'émetteur."
    reponse: vrai
    explication: "Il s'abonne au bus."
    phrase: "On ajoute un lecteur sans modifier l'émetteur."
---

## Définition

Un **bus** d'événements transporte des messages entre parties d'un système : un service **publie** un événement, ceux qui sont **abonnés** le reçoivent. L'émetteur ne connaît pas ses lecteurs et n'attend pas leur réponse. Kafka et RabbitMQ en sont des exemples.

## Analogie

Le panneau d'affichage d'une gare : on y affiche une annonce, chaque voyageur concerné la lit.

## En Java

```java
import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

record CommandePayee(long id) {}

class Bus {
    private final List<Consumer<CommandePayee>> abonnes = new ArrayList<>();
    void abonner(Consumer<CommandePayee> a) { abonnes.add(a); }
    void publier(CommandePayee e) { abonnes.forEach(a -> a.accept(e)); }   // l'émetteur ne connaît personne
}
// bus.abonner(e -> facturer(e.id()));  bus.abonner(e -> preparerColis(e.id()));
```

## Pièges courants

- Attendre une réponse sur un bus d'événements : ce n'est pas un appel de méthode.
- Ne plus savoir qui réagit à quoi quand les événements se multiplient.

## À retenir

- L'émetteur publie et continue, sans attendre les lecteurs.
- On ajoute un lecteur sans modifier l'émetteur.
