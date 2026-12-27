---
mot: DEBUG
titre: "Déboguer"
niveau: 1
voir_aussi: [BUG, STEP, IDE]
docs:
  - titre: "The jdb Command"
    url: https://docs.oracle.com/en/java/javase/21/docs/specs/man/jdb.html
defis:
  - affirmation: "Un débogueur permet d'inspecter les variables à l'arrêt."
    reponse: vrai
    explication: "C'est son usage principal."
    phrase: "Reproduire, observer, corriger."
  - affirmation: "Déboguer consiste à réécrire tout le programme."
    reponse: faux
    explication: "Il s'agit de trouver la cause précise."
    phrase: "Modifier au hasard sans avoir reproduit le problème."
---

## Définition

Déboguer, c'est **chercher la cause d'un défaut**, souvent en exécutant pas à pas et en observant les variables.

## Analogie

Un détective qui rejoue la scène au ralenti.

## En Java

```java
class Exemple {
  void exemple() {
    int somme = 0;
    for (int i = 1; i <= 3; i++) somme += i; // point d'arrêt ici pour suivre somme
  }
}
```

## Pièges courants

- Modifier au hasard sans avoir reproduit le problème.
- Oublier des `println` de débogage dans le code livré.

## À retenir

- Reproduire, observer, corriger.
- Un point d'arrêt met le programme en pause.
