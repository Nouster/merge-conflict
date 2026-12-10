---
mot: EXTENSION
titre: Ouvert à l'extension
niveau: 3
voir_aussi: [SOLID, OUVERT, STRATEGIE, DECORATEUR]
docs:
  - titre: Wikipédia – Principe ouvert/fermé
    url: https://fr.wikipedia.org/wiki/Principe_ouvert/ferm%C3%A9
defis:
  - affirmation: "Pour étendre une classe, il faut forcément en hériter."
    reponse: faux
    explication: "On peut aussi lui passer une stratégie ou l'envelopper."
    phrase: "On étend par héritage, par stratégie ou par enveloppe."
  - affirmation: "Un point d'extension est un endroit prévu pour brancher un nouveau comportement."
    reponse: vrai
    explication: "Une interface, un crochet, un écouteur."
    phrase: "Un point d'extension est un endroit prévu pour brancher un comportement."
---

## Définition

Le principe **ouvert/fermé** dit qu'un module est **ouvert à l'extension** : on peut lui ajouter un comportement en **branchant** du code neuf sur un **point d'extension** prévu (une interface, un crochet, un écouteur), sans modifier son code.

## Analogie

Un vélo avec un porte-bagages : on peut y accrocher sacoche, siège enfant ou panier sans toucher au cadre.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

interface Export { String format(List<String> lignes); }   // le point d'extension

class Rapport {
    private final List<Export> exports = new ArrayList<>();
    void brancher(Export e) { exports.add(e); }             // on étend sans modifier Rapport
    void exporter(List<String> lignes) {
        for (Export e : exports) System.out.println(e.format(lignes));
    }
}
// rapport.brancher(l -> String.join(";", l));   // un export CSV ajouté de l'extérieur
```

## Pièges courants

- Croire qu'étendre veut forcément dire hériter.
- Prévoir des points d'extension partout « au cas où » : chacun a un coût.

## À retenir

- Un point d'extension est un endroit prévu pour brancher un comportement.
- On étend par héritage, par stratégie ou par enveloppe.
