---
mot: POJO
titre: POJO
niveau: 3
voir_aussi: [BEAN, SPRING, DTO]
docs:
  - titre: Wikipédia – Plain Old Java Object
    url: https://fr.wikipedia.org/wiki/Plain_old_Java_object
defis:
  - affirmation: "Un POJO doit hériter d'une classe de framework pour être utilisable."
    reponse: faux
    explication: "Justement non : il ne dépend d'aucun framework."
    phrase: "Un POJO ne dépend d'aucun framework."
  - affirmation: "Un code métier en POJO se teste sans démarrer de framework."
    reponse: vrai
    explication: "Un simple `new` suffit."
    phrase: "Un code métier en POJO se teste sans framework."
---

## Définition

Un **POJO** (*Plain Old Java Object*) est un **objet Java ordinaire** : il n'hérite d'aucune classe de framework et n'implémente aucune interface imposée. Spring sait l'utiliser tel quel, et le code métier reste **testable sans framework**.

## Analogie

Un outil standard, sans marque imposée : il marche dans n'importe quel atelier.

## En Java

```java
// Un POJO : aucune annotation, aucun héritage imposé
class Facture {
    private final double montantHT;
    Facture(double montantHT) { this.montantHT = montantHT; }
    double ttc() { return montantHT * 1.2; }
}
// testable avec un simple new Facture(100).ttc()
```

## Pièges courants

- Lier le code métier au framework par héritage ou par annotations partout.
- Confondre POJO et DTO : un POJO peut avoir de vraies méthodes métier.

## À retenir

- Un POJO ne dépend d'aucun framework.
- Un code métier en POJO se teste sans framework.
