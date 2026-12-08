---
mot: DECORATEUR
titre: Décorateur
niveau: 2
voir_aussi: [PROXY, COMPOSITION, ADAPTATEUR]
docs:
  - titre: Refactoring.Guru – Décorateur
    url: https://refactoring.guru/fr/design-patterns/decorator
defis:
  - affirmation: "Un café décoré par du lait n'est plus un `instanceof Cafe`."
    reponse: vrai
    explication: "Tester l'identité d'un objet décoré est un piège."
    phrase: "Tester l'identité (`instanceof Cafe`) d'un objet décoré : il n'est plus un `Cafe`."
  - affirmation: "Le décorateur oblige à créer une sous-classe par combinaison."
    reponse: faux
    explication: "C'est justement l'explosion qu'il évite."
    phrase: "Créer une sous-classe par combinaison (CaféLaitSirop…) : c'est l'explosion que le décorateur évite."
---

## Définition

Le **Décorateur** ajoute un comportement à un objet en l'**enveloppant** dans un autre objet qui a la même interface. Chaque décorateur fait sa part puis délègue à l'objet enveloppé ; on peut les empiler dans n'importe quel ordre. Les flux de `java.io` (`BufferedReader`, `GZIPInputStream`…) sont des décorateurs.

## Analogie

Habiller quelqu'un en couches : un t-shirt, puis un pull, puis un manteau. Chaque couche ajoute quelque chose, et la personne reste la même.

## En Java

```java
interface Boisson {
    double prix();
    String description();
}

class Cafe implements Boisson {
    public double prix() { return 1.50; }
    public String description() { return "café"; }
}

class AvecLait implements Boisson {
    private final Boisson boisson;
    AvecLait(Boisson boisson) { this.boisson = boisson; }
    public double prix() { return boisson.prix() + 0.30; }
    public String description() { return boisson.description() + " + lait"; }
}

class AvecSirop implements Boisson {
    private final Boisson boisson;
    AvecSirop(Boisson boisson) { this.boisson = boisson; }
    public double prix() { return boisson.prix() + 0.50; }
    public String description() { return boisson.description() + " + sirop"; }
}

// Boisson b = new AvecSirop(new AvecLait(new Cafe()));  → 2.30, "café + lait + sirop"
```

## Pièges courants

- Créer une sous-classe par combinaison (CaféLaitSirop…) : c'est l'explosion que le décorateur évite.
- Dépendre de l'ordre d'empilement sans le documenter.
- Tester l'identité (`instanceof Cafe`) d'un objet décoré : il n'est plus un `Cafe`.

## À retenir

- Même interface, on enveloppe et on délègue.
- Empilable, combinable à l'exécution.
- Alternative souple à l'héritage.
