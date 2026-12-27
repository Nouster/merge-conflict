---
mot: DIAMANT
titre: Problème du diamant
niveau: 2
voir_aussi: [INHERITANCE, INTERFACE, DEFAULT, MIXIN]
docs:
  - titre: The Java Tutorials – Héritage multiple de types
    url: https://docs.oracle.com/javase/tutorial/java/IandI/multipleinheritance.html
defis:
  - affirmation: "Java autorise une classe à hériter de deux classes pour éviter le diamant."
    reponse: faux
    explication: "Java interdit l'héritage multiple de classes : une seule classe mère."
    phrase: "Croire que le problème n'existe pas en Java : les méthodes `default` le ramènent."
  - affirmation: "Avec des méthodes `default`, une classe peut hériter de deux implémentations du même nom."
    reponse: vrai
    explication: "Elle doit alors choisir en redéfinissant la méthode."
    phrase: "`A.super.m()` choisit la version voulue."
---

## Définition

Le **problème du diamant** apparaît quand une classe hérite de **deux parents qui ont eux-mêmes un ancêtre commun** : quelle version d'une méthode appeler ? Java l'évite en **interdisant** l'héritage multiple de classes, mais l'autorise pour les interfaces.

## Analogie

Deux recettes héritées de la même grand-mère, mais modifiées chacune de leur côté : laquelle suivre ?

## En Java

```java
interface A { default String nom() { return "A"; } }
interface B { default String nom() { return "B"; } }

class C implements A, B {
    @Override
    public String nom() {
        return A.super.nom();   // on tranche explicitement
    }
}
```

## Pièges courants

- Croire que le problème n'existe pas en Java : les méthodes `default` le ramènent.
- Ne pas redéfinir la méthode en conflit : la classe ne compile pas.

## À retenir

- Une seule classe mère, plusieurs interfaces.
- `A.super.m()` choisit la version voulue.
