---
mot: NULLOBJECT
titre: Null Object
niveau: 3
voir_aussi: [STRATEGIE, ETAT, PROXY]
docs:
  - titre: Martin Fowler – Special Case
    url: https://martinfowler.com/eaaCatalog/specialCase.html
defis:
  - affirmation: "Un Null Object peut cacher une vraie erreur."
    reponse: vrai
    explication: "Une donnée manquante doit parfois faire échouer."
    phrase: "Cacher une vraie erreur derrière un objet qui ne fait rien : une donnée manquante doit parfois faire échouer."
  - affirmation: "Un Null Object doit lever une exception quand on l'appelle."
    reponse: faux
    explication: "Il a la même interface et aucun effet."
    phrase: "Même interface, aucun effet."
---

## Définition

Un **Null Object** remplace `null` par un **objet qui ne fait rien**, mais qui respecte la même interface. Le code appelant n'a plus besoin de tester `if (x != null)` partout.

## Analogie

Un remplaçant muet dans une chorale : il tient la place et suit la partition, sans chanter faux.

## En Java

```java
interface Remise {
    double appliquer(double prix);
}

class RemisePourcentage implements Remise {
    private final double taux;
    RemisePourcentage(double taux) { this.taux = taux; }
    public double appliquer(double prix) { return prix * (1 - taux); }
}

class AucuneRemise implements Remise {   // le Null Object
    public double appliquer(double prix) { return prix; }
}

class Caisse {
    static Remise remiseDe(String code) {
        return "NOEL".equals(code) ? new RemisePourcentage(0.1) : new AucuneRemise(); // jamais null
    }
    public static void main(String[] args) {
        System.out.println(remiseDe("INCONNU").appliquer(50));   // 50.0, sans if
    }
}
```

## Pièges courants

- Cacher une vraie erreur derrière un objet qui ne fait rien : une donnée manquante doit parfois faire échouer.
- Un Null Object qui a un comportement surprenant (lever une exception, écrire en base).

## À retenir

- Un objet neutre à la place de `null`.
- Même interface, aucun effet.
- Moins de `if (x != null)`.
