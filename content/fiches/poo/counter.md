---
mot: COUNTER
titre: "Compteur"
niveau: 1
voir_aussi: [LOOP, FOR]
docs:
  - titre: "The Java Tutorials – The for Statement"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/for.html
defis:
  - affirmation: "`i++` augmente `i` de un."
    reponse: vrai
    explication: "C'est l'incrémentation."
    phrase: "On l'initialise avant de compter."
  - affirmation: "Un compteur commence forcément à 1."
    reponse: faux
    explication: "Il commence souvent à 0."
    phrase: "Déclarer le compteur dans la boucle et le remettre à zéro à chaque tour."
---

## Définition

Un compteur est une **variable qu'on incrémente** pour compter les tours ou les événements.

## Analogie

Le clicker d'un agent à l'entrée d'un stade.

## En Java

```java
class Exemple {
  void exemple() {
    int vus = 0; // compteur
    for (int i = 0; i < 5; i++) vus++;
  }
}
```

## Pièges courants

- Déclarer le compteur dans la boucle et le remettre à zéro à chaque tour.
- L'erreur d'un cran : `<=` au lieu de `<`.

## À retenir

- On l'initialise avant de compter.
- `++` ajoute un.
