---
mot: MIXIN
titre: Mixin
niveau: 3
voir_aussi: [INTERFACE, INHERITANCE, DELEGATION, COMPOSITION]
docs:
  - titre: Wikipédia – Trait (programmation)
    url: https://fr.wikipedia.org/wiki/Trait_(programmation)
  - titre: The Java Tutorials – Default Methods
    url: https://docs.oracle.com/javase/tutorial/java/IandI/defaultmethods.html
defis:
  - affirmation: "En Java, un mixin s'écrit avec une interface et des méthodes `default`."
    reponse: vrai
    explication: "PHP parle de trait, Ruby de module."
    phrase: "En Java : interfaces + méthodes `default`."
  - affirmation: "Un mixin Java peut stocker son propre état dans des attributs d'instance."
    reponse: faux
    explication: "Une interface n'en a pas ; il s'appuie sur des méthodes que la classe fournit."
    phrase: "Une interface ne peut pas avoir d'attributs d'instance : le mixin s'appuie sur des méthodes abstraites (`creeLe()`) que la classe fournit."
---

## Définition

Un mixin est un ensemble de méthodes qu'on **ajoute à une classe pour lui donner un comportement, sans en être la classe mère**. Java n'a pas de mot-clé `mixin`, mais les **interfaces avec méthodes `default`** (Java 8+) jouent ce rôle : une classe peut en « mélanger » plusieurs.

## Analogie

Les options d'une voiture : GPS, toit ouvrant, sièges chauffants. Chaque option s'ajoute à n'importe quel modèle sans changer sa famille.

## En Java

```java
interface Horodatable {
    long creeLe();

    default boolean estRecent() {
        return System.currentTimeMillis() - creeLe() < 24 * 3600 * 1000L;
    }
}

interface Nommable {
    String nom();

    default String initiales() {
        return nom().isEmpty() ? "" : nom().substring(0, 1).toUpperCase();
    }
}

// Deux comportements « mélangés » dans un record
record Document(String nom, long creeLe) implements Horodatable, Nommable { }

// new Document("rapport", System.currentTimeMillis()).estRecent() → true
```

## Pièges courants

- Une interface ne peut pas avoir d'attributs d'instance : le mixin s'appuie sur des méthodes abstraites (`creeLe()`) que la classe fournit.
- Deux interfaces avec la même méthode `default` : la classe doit la redéfinir pour lever le conflit.

## À retenir

- Mixin = comportement ajouté sans héritage de classe.
- En Java : interfaces + méthodes `default`.
- PHP appelle ça un *trait*, Ruby un *module*.
