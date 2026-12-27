---
mot: INTERFACE
titre: Interface
niveau: 1
voir_aussi: [ABSTRAITE, POLYMORPHISME, MIXIN, INHERITANCE]
docs:
  - titre: The Java Tutorials – Interfaces
    url: https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html
  - titre: The Java Tutorials – Default Methods
    url: https://docs.oracle.com/javase/tutorial/java/IandI/defaultmethods.html
defis:
  - affirmation: "Une interface peut avoir des attributs d'instance."
    reponse: faux
    explication: "Seulement des constantes (`static final`)."
    phrase: "Une interface n'a pas d'attributs d'instance : seulement des constantes (`static final`)."
  - affirmation: "Une classe peut implémenter plusieurs interfaces mais n'avoir qu'une classe mère."
    reponse: vrai
    explication: "C'est le moyen de combiner plusieurs contrats."
    phrase: "Plusieurs interfaces par classe, mais une seule classe mère."
---

## Définition

Une interface est un **contrat** : la liste des méthodes qu'une classe s'engage à fournir. Une classe l'**implémente** avec `implements`, et peut implémenter **plusieurs** interfaces. Depuis Java 8, une interface peut aussi contenir des méthodes `default` (avec du code) et `static`.

## Analogie

Une prise électrique normalisée : tout appareil qui respecte la norme s'y branche, quelle que soit sa marque.

## En Java

```java
interface Payable {
    double montantDu();

    default String recapitulatif() {
        return "À payer : " + montantDu() + " €";
    }
}

class Facture implements Payable {
    private final double total;

    Facture(double total) {
        this.total = total;
    }

    @Override
    public double montantDu() {
        return total;
    }
}

class Salaire implements Payable {
    @Override
    public double montantDu() {
        return 2100.0;
    }
}
```

## Pièges courants

- Les méthodes d'une interface sont `public` : dans la classe, oublier `public` en les implémentant ne compile pas.
- On ne peut pas instancier une interface (`new Payable()` est interdit, sauf classe anonyme).
- Une interface n'a pas d'attributs d'instance : seulement des constantes (`static final`).

## À retenir

- `interface` = contrat ; `implements` = je le respecte.
- Plusieurs interfaces par classe, mais une seule classe mère.
- Programmer « vers l'interface » : `Payable p = new Facture(80);`.
