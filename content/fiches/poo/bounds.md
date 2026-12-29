---
mot: BOUNDS
titre: Bornes génériques
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Bornes génériques
  url: https://docs.oracle.com/javase/tutorial/java/generics/bounded.html
defis:
- affirmation: Avec T extends Number, on peut appeler doubleValue sur une valeur de type T.
  reponse: vrai
  explication: Une borne extends autorise les méthodes du type limite.
  phrase: Une borne extends autorise les méthodes du type limite.
- affirmation: Pour borner un type par une interface, on écrit implements dans les chevrons.
  reponse: faux
  explication: On utilise extends, même pour une interface.
  phrase: 'Écrire implements dans une borne : on utilise extends, même pour une interface.'
---

## Définition

Contraintes qui **limitent les types acceptés par un paramètre générique**. Elles permettent d'appeler les méthodes garanties par le type limite.

## Analogie

Un manège avec une taille minimale : tout le monde ne monte pas, mais on sait qui est à bord.

## En Java

```java
class Calcul {
    static <T extends Number> double somme(T a, T b) { // T limité à Number
        return a.doubleValue() + b.doubleValue();
    }
}
```

## Pièges courants

- Écrire implements dans une borne : on utilise extends, même pour une interface.
- Ajouter à une List<? extends Number> : préférer ? super pour écrire.

## À retenir

- Une borne extends autorise les méthodes du type limite.
- extends pour lire, super pour écrire.
