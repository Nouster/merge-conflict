---
mot: GOF
titre: Gang of Four
niveau: 1
voir_aussi: [PATRON, CREATION, STRUCTURE]
docs:
  - titre: Wikipédia – Patron de conception
    url: https://fr.wikipedia.org/wiki/Patron_de_conception
  - titre: Refactoring.Guru – Catalogue des patrons
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Les patrons du Gang of Four sont propres à Java."
    reponse: faux
    explication: "Ils viennent de Smalltalk et C++."
    phrase: "Penser que les patrons sont propres à Java : ils viennent de Smalltalk et C++."
  - affirmation: "Les lambdas et les `enum` ont rendu certains patrons inutiles."
    reponse: vrai
    explication: "Le langage fait le travail."
    phrase: "Oublier que certains sont devenus inutiles grâce au langage (lambdas, `enum`)."
---

## Définition

Le **Gang of Four** (GoF) désigne Erich Gamma, Richard Helm, Ralph Johnson et John Vlissides, auteurs en 1994 de *Design Patterns: Elements of Reusable Object-Oriented Software*. Ce livre décrit **23 patrons** classés en trois familles : **création** (5), **structure** (7) et **comportement** (11). Il a donné son vocabulaire commun à toute la profession.

## Analogie

Un livre de recettes de référence : chaque recette a un nom que tous les cuisiniers comprennent. Dire « une béchamel » suffit, sans détailler les étapes.

## En Java

```java
// Le vocabulaire du GoF permet de nommer une intention en un mot.
// Ici, trois patrons, un de chaque famille :

interface Message { String texte(); }

// Création : Fabrique
final class Messages {
    private Messages() { }
    static Message de(String t) { return () -> t; }
}

// Structure : Décorateur
class EnMajuscules implements Message {
    private final Message m;
    EnMajuscules(Message m) { this.m = m; }
    public String texte() { return m.texte().toUpperCase(); }
}

// Comportement : Stratégie
interface Envoi { void envoyer(Message m); }

class Demo {
    static void lancer() {
        Envoi console = m -> System.out.println(m.texte());
        console.envoyer(new EnMajuscules(Messages.de("bonjour")));
    }
}
```

## Pièges courants

- Appliquer les 23 patrons comme une check-list : un patron répond à un problème précis.
- Penser que les patrons sont propres à Java : ils viennent de Smalltalk et C++.
- Oublier que certains sont devenus inutiles grâce au langage (lambdas, `enum`).

## À retenir

- 4 auteurs, 23 patrons, 3 familles, 1994.
- Avant tout un vocabulaire partagé.
- Un patron se choisit pour un problème, pas pour lui-même.
