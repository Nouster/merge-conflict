---
mot: CONTRAT
titre: Contrat
niveau: 3
voir_aussi: [PRECONDITION, INVARIANT, INTERFACE, LISKOV]
docs:
  - titre: Wikipédia – Programmation par contrat
    url: https://fr.wikipedia.org/wiki/Programmation_par_contrat
defis:
  - affirmation: "Le contrat d'une méthode n'est écrit que dans le code."
    reponse: faux
    explication: "Il est souvent dans la documentation : préconditions, résultat promis, exceptions."
    phrase: "Ne pas documenter le contrat : chacun l'interprète à sa façon."
  - affirmation: "Une redéfinition peut promettre davantage que la méthode de sa mère."
    reponse: vrai
    explication: "Elle peut garantir plus, mais jamais moins."
    phrase: "Respecté par toute implémentation."
---

## Définition

Un **contrat** décrit ce qu'une méthode **exige** (préconditions) et ce qu'elle **promet** (postconditions). L'**interface** le formalise ; toute classe qui l'implémente doit le **respecter**.

## Analogie

Un devis signé : ce que le client doit fournir, et ce que l'artisan s'engage à livrer.

## En Java

```java
interface Pile {
    /** Précondition : la pile n'est pas vide. Postcondition : retire et renvoie le sommet. */
    int depiler();
}

class PileTableau implements Pile {
    private int[] t = new int[10];
    private int n;

    @Override
    public int depiler() {
        if (n == 0) throw new IllegalStateException("pile vide");
        return t[--n];
    }
}
```

## Pièges courants

- Ne pas documenter le contrat : chacun l'interprète à sa façon.
- Le violer dans une sous-classe : le programme plante là où on ne l'attend pas.

## À retenir

- Exige et promet.
- Respecté par toute implémentation.
