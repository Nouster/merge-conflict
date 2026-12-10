---
mot: MUTANT
titre: Mutant
niveau: 3
voir_aussi: [MUTATION, SURVIVANT, TUE, PITEST]
docs:
  - titre: PIT – Mutation testing
    url: https://pitest.org/
defis:
  - affirmation: "Un mutant est un bug que les développeurs ont écrit par erreur."
    reponse: faux
    explication: "C'est une modification faite exprès par l'outil."
    phrase: "Un mutant est une modification faite exprès par l'outil."
  - affirmation: "Chaque mutant ne change qu'une petite chose, comme `>` en `>=`."
    reponse: vrai
    explication: "Une seule modification à la fois."
    phrase: "Chaque mutant ne change qu'une petite chose."
---

## Définition

Un **mutant** est une **copie du code** où l'outil a fait **exprès** une petite modification : `>` devient `>=`, `+` devient `-`, un `return` renvoie `null`. Si les tests le remarquent, ils vérifient bien cette ligne.

## Analogie

Un exercice d'alerte incendie : on simule un départ de feu pour vérifier que l'alarme sonne.

## En Java

```java
class Majorite {
    static boolean majeur(int age) {
        return age >= 18;
        // mutant 1 : return age > 18;    (une limite déplacée)
        // mutant 2 : return true;         (le résultat remplacé)
    }
}
```

## Pièges courants

- Croire qu'un mutant est un bug du projet.
- Regarder le nombre de mutants plutôt que ceux qui survivent.

## À retenir

- Un mutant est une modification faite exprès par l'outil.
- Chaque mutant ne change qu'une petite chose.
