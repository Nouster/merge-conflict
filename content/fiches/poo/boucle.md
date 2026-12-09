---
mot: "BOUCLE"
titre: "Boucle"
niveau: 1
voir_aussi: ["INDEX", "TABLEAU", "BOOLEEN"]
docs:
  - titre: The Java Tutorials – L'instruction for
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/for.html
defis:
  - affirmation: "Une boucle `while` s'exécute toujours au moins une fois."
    reponse: faux
    explication: "Si la condition est fausse dès le départ, elle ne s'exécute jamais."
    phrase: "Croire qu'une boucle `while` s'exécute toujours une fois : avec une condition fausse au départ, elle ne tourne jamais."
  - affirmation: "Oublier d'incrémenter `i` fabrique une boucle infinie."
    reponse: vrai
    explication: "La condition reste vraie pour toujours."
    phrase: "Oublier d'incrémenter `i` : la condition reste vraie et le programme ne s'arrête plus."
---

## Définition

Une **boucle** **répète** des instructions tant qu'une condition est vraie : `for` quand on connaît le nombre de tours, `while` sinon. `for (int i = 0; i < 5; i++)` répète cinq fois.

## Analogie

Un essorage de machine à laver : le tambour tourne, un tour après l'autre, jusqu'à ce que le temps soit écoulé.

## En Java

```java
class Demo {
    void exemple() {
        int[] notes = {15, 12, 18};
        for (int i = 0; i < notes.length; i++) {
            System.out.println(notes[i]);
        }
    }
}
```

## Pièges courants

- Croire qu'une boucle `while` s'exécute toujours une fois : avec une condition fausse au départ, elle ne tourne jamais.
- Oublier d'incrémenter `i` : la condition reste vraie et le programme ne s'arrête plus.

## À retenir

- `for` : nombre de tours connu ; `while` : tant que.
- Toujours vérifier que la condition finit par devenir fausse.
