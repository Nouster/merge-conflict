---
mot: MACRO
titre: Macro-commande
niveau: 2
voir_aussi: [COMMANDE, COMPOSITE, EXECUTER]
docs:
  - titre: Refactoring.Guru – Commande
    url: https://refactoring.guru/fr/design-patterns/command
defis:
  - affirmation: "Une macro-commande a une interface différente des commandes simples."
    reponse: faux
    explication: "Elle a la même : `executer()`."
    phrase: "Une macro-commande a la même interface qu'une commande simple."
  - affirmation: "Pour annuler une macro, on annule ses commandes dans l'ordre inverse."
    reponse: vrai
    explication: "La dernière d'abord."
    phrase: "On annule une macro dans l'ordre inverse."
---

## Définition

Une **macro-commande** est une commande **faite d'autres commandes**, exécutées d'un coup. Elle a la **même interface** qu'une commande simple : c'est un Composite de commandes. On peut l'enregistrer et la rejouer d'un bloc.

## Analogie

Une recette enregistrée dans un robot de cuisine : un bouton, et il enchaîne mixer, chauffer, mélanger.

## En Java

```java
import java.util.List;

interface Commande { void executer(); }

record Macro(List<Commande> etapes) implements Commande {   // même interface qu'une commande simple
    public void executer() { etapes.forEach(Commande::executer); }
}

class Demo {
    static Commande titre() {
        return new Macro(List.of(
            () -> System.out.println("gras"),
            () -> System.out.println("centré")));
    }
}
```

## Pièges courants

- Annuler une macro dans l'ordre d'exécution : il faut l'ordre inverse.
- Laisser une étape échouer en plein milieu sans défaire les précédentes.

## À retenir

- Une macro-commande a la même interface qu'une commande simple.
- On annule une macro dans l'ordre inverse.
