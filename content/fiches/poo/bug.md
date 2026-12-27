---
mot: BUG
titre: "Bug"
niveau: 1
voir_aussi: [DEBUG, ERROR]
docs:
  - titre: "The jdb Command"
    url: https://docs.oracle.com/en/java/javase/21/docs/specs/man/jdb.html
defis:
  - affirmation: "Un programme qui compile peut contenir des bugs."
    reponse: vrai
    explication: "Le compilateur ne vérifie pas l'intention."
    phrase: "Reproduire avant de corriger."
  - affirmation: "Le compilateur détecte tous les bugs."
    reponse: faux
    explication: "Les erreurs de logique lui échappent."
    phrase: "Croire qu'un programme qui compile n'a pas de bug."
---

## Définition

Un bug est un **défaut du programme** qui produit un comportement différent de celui attendu.

## Analogie

Une faute dans une recette : le gâteau sort, mais raté.

## En Java

```java
class Exemple {
  void exemple() {
    int[] notes = {1, 2, 3};
    int somme = 0;
    for (int i = 0; i < notes.length - 1; i++) somme += notes[i]; // bug : oublie la dernière
  }
}
```

## Pièges courants

- Croire qu'un programme qui compile n'a pas de bug.
- Corriger le symptôme sans chercher la cause.

## À retenir

- Reproduire avant de corriger.
- Un test évite son retour.
