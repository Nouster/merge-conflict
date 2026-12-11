---
mot: OBSERVATEUR
titre: Observateur
niveau: 1
voir_aussi: [STRATEGIE, MEDIATEUR, COMMANDE]
docs:
  - titre: Refactoring.Guru – Observateur
    url: https://refactoring.guru/fr/design-patterns/observer
defis:
  - affirmation: "Un abonné qui oublie de se désabonner est libéré par le garbage collector."
    reponse: faux
    explication: "Il reste en mémoire tant que le sujet existe."
    phrase: "Oublier de se désabonner : l'abonné reste en mémoire tant que le sujet existe."
  - affirmation: "Le sujet ne connaît pas les classes de ses abonnés."
    reponse: vrai
    explication: "Il passe par une interface."
    phrase: "Le sujet ne connaît pas les classes des abonnés."
---

## Définition

L'**Observateur** définit une relation un-à-plusieurs : quand un **sujet** change, tous ses **abonnés** sont prévenus automatiquement. Le sujet ne connaît que l'interface des abonnés, pas leurs classes. Les écouteurs d'événements (`ActionListener`, `addEventListener`) suivent ce patron.

## Analogie

Un abonnement à une newsletter : on s'inscrit une fois, et chaque nouveau numéro arrive dans la boîte sans avoir à le demander.

## En Java

```java
import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

class Thermometre {
    private final List<Consumer<Double>> abonnes = new ArrayList<>();

    void abonner(Consumer<Double> abonne) {
        abonnes.add(abonne);
    }

    void mesurer(double temperature) {
        abonnes.forEach(a -> a.accept(temperature)); // tout le monde est prévenu
    }
}

class Demo {
    static void lancer() {
        Thermometre t = new Thermometre();
        t.abonner(temp -> System.out.println("Affichage : " + temp + " °C"));
        t.abonner(temp -> { if (temp > 30) System.out.println("Alerte chaleur !"); });
        t.mesurer(32.5);
    }
}
```

## Pièges courants

- Oublier de se désabonner : l'abonné reste en mémoire tant que le sujet existe.
- Faire dépendre le résultat de l'ordre de notification des abonnés.
- Notifier depuis le sujet pendant qu'un abonné modifie la liste : `ConcurrentModificationException`.

## À retenir

- Sujet + abonnés, liés par une interface.
- Le sujet ne connaît pas les classes des abonnés.
- Prévoir le désabonnement.
