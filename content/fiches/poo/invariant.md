---
mot: INVARIANT
titre: Invariant
niveau: 3
voir_aussi: [ENCAPSULATION, PRECONDITION, CONTRAT, ASSERT]
docs:
  - titre: Wikipédia – Invariant (informatique)
    url: https://fr.wikipedia.org/wiki/Invariant_(informatique)
defis:
  - affirmation: "Un invariant peut être faux au milieu d'une méthode publique."
    reponse: faux
    explication: "Il peut l'être brièvement, mais doit être rétabli avant la sortie de la méthode."
    phrase: "Laisser un setter qui permet de casser l'invariant."
  - affirmation: "Le constructeur doit établir l'invariant."
    reponse: vrai
    explication: "Un objet doit être valide dès sa création."
    phrase: "L'encapsulation le protège."
---

## Définition

Un **invariant** est une **condition qui reste vraie pour un objet pendant toute sa vie**, par exemple « le solde est positif ». Le **constructeur** l'établit ; chaque **méthode publique** le conserve.

## Analogie

La règle d'un jeu : quoi qu'il se passe, elle doit toujours être respectée à la fin de chaque tour.

## En Java

```java
class Intervalle {
    private final int min;
    private final int max;     // invariant : min <= max

    Intervalle(int min, int max) {
        if (min > max) throw new IllegalArgumentException("min > max");
        this.min = min;
        this.max = max;
    }

    int largeur() { return max - min; }
}
```

## Pièges courants

- Laisser un setter qui permet de casser l'invariant.
- Valider ailleurs que dans la classe : n'importe qui peut contourner la règle.

## À retenir

- Vrai après la construction et après chaque méthode publique.
- L'encapsulation le protège.
