---
mot: REUSE
titre: "Réutilisation du code"
niveau: 2
voir_aussi: [REFACTOR, HASA]
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "La composition permet de réutiliser du code."
    reponse: vrai
    explication: "Elle délègue à un objet."
    phrase: "Une seule version d'une règle."
  - affirmation: "Copier-coller est la meilleure réutilisation."
    reponse: faux
    explication: "Un bug se trouve alors en plusieurs endroits."
    phrase: "Recopier un bloc au lieu de l'extraire."
---

## Définition

Réutiliser, c'est **tirer parti d'un code existant** au lieu de le recopier.

## Analogie

Une pièce standard montée sur plusieurs machines.

## En Java

```java
class Calculs {
  static double ttc(double ht) { return ht * 1.2; } // réutilisé partout
}
```

## Pièges courants

- Recopier un bloc au lieu de l'extraire.
- Hériter seulement pour réutiliser.

## À retenir

- Une seule version d'une règle.
- La composition réutilise sans lien fort.
