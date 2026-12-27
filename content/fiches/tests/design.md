---
mot: DESIGN
titre: Conception (design)
niveau: 2
voir_aussi: [REFACTOR, ARRANGE, MOCK]
docs:
  - titre: "Martin Fowler – Beck Design Rules"
    url: https://martinfowler.com/bliki/BeckDesignRules.html
defis:
  - affirmation: "Injecter les dépendances aide à tester le code."
    reponse: vrai
    explication: "Le test peut fournir sa propre version."
    phrase: "Injecter les dépendances rend le code testable."
  - affirmation: "Un test difficile à écrire prouve seulement que le testeur manque d'habitude."
    reponse: faux
    explication: "C'est souvent le code qui est trop couplé."
    phrase: "Un test difficile à écrire signale souvent un couplage trop fort."
---

## Définition

Le **design** est la façon dont le code est découpé : responsabilités, dépendances, interfaces. Écrire le test avant le code oblige à **penser d'abord à l'usage**, ce qui pousse vers un découpage simple et découplé.

## Analogie

Dessiner la prise avant de fabriquer l'appareil : on sait d'avance comment il se branchera.

## En Java

```java
import java.time.LocalTime;
import java.util.function.Supplier;

class Accueil {
    private final Supplier<LocalTime> horloge; // dépendance injectée : le test choisit l'heure

    Accueil(Supplier<LocalTime> horloge) {
        this.horloge = horloge;
    }

    String saluer() {
        return horloge.get().getHour() < 18 ? "Bonjour" : "Bonsoir";
    }
}
```

## Pièges courants

- Croire que les tests garantissent à eux seuls une bonne conception : il faut aussi refactorer.
- Ajouter des abstractions « au cas où » sans qu'aucun test ne les demande.

## À retenir

- Un test difficile à écrire signale souvent un couplage trop fort.
- Injecter les dépendances rend le code testable.
