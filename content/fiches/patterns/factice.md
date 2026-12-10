---
mot: FACTICE
titre: Objet factice
niveau: 3
voir_aussi: [INJECTION, REPOSITORY, CHAMP]
docs:
  - titre: Martin Fowler – Mocks Aren't Stubs
    url: https://martinfowler.com/articles/mocksArentStubs.html
defis:
  - affirmation: "Pour tester un service, il faut toujours une vraie base de données."
    reponse: faux
    explication: "On injecte un dépôt factice en mémoire."
    phrase: "On injecte un objet factice à la place de la vraie dépendance pour tester."
  - affirmation: "L'injection de dépendances rend les objets factices faciles à utiliser."
    reponse: vrai
    explication: "On passe le faux au constructeur."
    phrase: "L'injection rend les objets factices faciles à utiliser."
---

## Définition

Un objet **factice** (un *fake*) est une **fausse implémentation** simple d'une dépendance : un dépôt en mémoire au lieu d'une base, une horloge figée. Grâce à l'injection, on le **passe au constructeur** pour tester un service vite et sans réseau.

## Analogie

Un mannequin de crash-test : on l'utilise à la place d'un humain pour tester la voiture.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

interface Depot { void sauver(String s); }

class DepotFactice implements Depot {          // en mémoire, pour les tests
    final List<String> sauves = new ArrayList<>();
    public void sauver(String s) { sauves.add(s); }
}

class Inscription {
    private final Depot depot;
    Inscription(Depot depot) { this.depot = depot; }
    void inscrire(String nom) { depot.sauver(nom.trim()); }
}
// test : DepotFactice d = new DepotFactice(); new Inscription(d).inscrire(" Ada "); → d.sauves == [Ada]
```

## Pièges courants

- Créer la dépendance avec `new` dans la classe : impossible de la remplacer par un factice.
- Donner au factice une logique si compliquée qu'il lui faudrait ses propres tests.

## À retenir

- On injecte un objet factice à la place de la vraie dépendance pour tester.
- L'injection rend les objets factices faciles à utiliser.
