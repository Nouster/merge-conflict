---
mot: BREAKPOINT
titre: Point d'arrêt
niveau: 1
voir_aussi: [DEBUG, BUG, PRINTLN]
docs:
  - titre: IntelliJ IDEA – Breakpoints
    url: https://www.jetbrains.com/help/idea/using-breakpoints.html
defis:
  - affirmation: "Un point d'arrêt modifie le code du programme."
    reponse: faux
    explication: "Il est posé dans l'éditeur, le code ne change pas."
    phrase: "Un point d'arrêt fige le programme pour lire ses variables."
  - affirmation: "On peut lancer un test en mode débogage et s'arrêter dans le code testé."
    reponse: vrai
    explication: "Clic droit, « Debug »."
    phrase: "On peut déboguer un test pour s'arrêter dans le code testé."
---

## Définition

Un **point d'arrêt** (*breakpoint*) est posé sur une ligne : en mode débogage, le programme **s'arrête** juste avant elle. On voit alors la valeur de chaque variable, et on avance pas à pas.

## Analogie

Mettre une vidéo sur pause pour regarder une image en détail.

## En Java

```java
class Remise {
    static int appliquer(int prix, int pourcent) {
        int reduction = prix * pourcent / 100;   // ← point d'arrêt ici : on lit prix, pourcent, reduction
        return prix - reduction;
    }
}
```

## Pièges courants

- Lancer le programme normalement : les points d'arrêt ne servent qu'en mode débogage.
- Poser dix points d'arrêt au hasard au lieu de partir d'une hypothèse.

## À retenir

- Un point d'arrêt fige le programme pour lire ses variables.
- On peut déboguer un test pour s'arrêter dans le code testé.
