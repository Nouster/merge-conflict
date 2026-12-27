---
mot: STEP
titre: "Exécution pas à pas"
niveau: 1
voir_aussi: [DEBUG, IDE]
docs:
  - titre: "The jdb Command"
    url: https://docs.oracle.com/en/java/javase/21/docs/specs/man/jdb.html
defis:
  - affirmation: "« Step over » exécute l'appel sans s'y arrêter."
    reponse: vrai
    explication: "C'est la différence avec « into »."
    phrase: "« over » franchit l'appel."
  - affirmation: "« Step into » saute la méthode."
    reponse: faux
    explication: "Il entre dans la méthode."
    phrase: "Entrer dans chaque méthode de bibliothèque et s'y perdre."
---

## Définition

« Step » désigne **l'avancée d'une ligne** dans un débogueur : entrer dans un appel (into) ou le franchir (over).

## Analogie

Avancer un film image par image.

## En Java

```java
class Exemple {
  void exemple() {
    int a = Math.abs(-3); // « into » entrerait dans abs
    int b = a + 1;
  }
}
```

## Pièges courants

- Entrer dans chaque méthode de bibliothèque et s'y perdre.
- Oublier de poser un point d'arrêt avant de lancer le débogage.

## À retenir

- « over » franchit l'appel.
- « into » entre dedans.
