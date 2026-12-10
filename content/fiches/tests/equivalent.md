---
mot: EQUIVALENT
titre: Mutant équivalent
niveau: 3
voir_aussi: [MUTANT, SURVIVANT, MUTATION]
docs:
  - titre: PIT – FAQ
    url: https://pitest.org/faq/
defis:
  - affirmation: "Tout mutant survivant peut être tué par un meilleur test."
    reponse: faux
    explication: "Un mutant équivalent ne change rien : aucun test ne peut le tuer."
    phrase: "Aucun test ne peut tuer un mutant équivalent."
  - affirmation: "Les mutants équivalents faussent le score de mutation."
    reponse: vrai
    explication: "Ils survivent forcément."
    phrase: "Les mutants équivalents faussent le score."
---

## Définition

Un mutant **équivalent** est modifié mais se **comporte exactement** comme l'original : aucun test ne peut le distinguer. Il **survit forcément** et fausse le score ; on le repère à la main.

## Analogie

Remplacer « 2 × 3 » par « 3 × 2 » dans une recette : c'est écrit autrement, le gâteau est le même.

## En Java

```java
class Boucle {
    static int somme(int[] t) {
        int s = 0;
        for (int i = 0; i < t.length; i++) s += t[i];
        // mutant équivalent : « i != t.length » au lieu de « i < t.length » → même comportement
        return s;
    }
}
```

## Pièges courants

- S'acharner à tuer un mutant équivalent.
- Viser 100 % de score sans tenir compte des mutants équivalents.

## À retenir

- Aucun test ne peut tuer un mutant équivalent.
- Les mutants équivalents faussent le score.
