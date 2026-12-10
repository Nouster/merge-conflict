---
mot: CANARD
titre: Méthode du canard en plastique
niveau: 1
voir_aussi: [DEBUG, HYPOTHESE]
docs:
  - titre: Wikipédia – Méthode du canard en plastique
    url: https://fr.wikipedia.org/wiki/M%C3%A9thode_du_canard_en_plastique
defis:
  - affirmation: "La méthode du canard exige un collègue qui connaît le code."
    reponse: faux
    explication: "Un objet suffit : c'est d'expliquer qui aide."
    phrase: "Expliquer son code à voix haute fait souvent trouver le bug."
  - affirmation: "Expliquer son code à voix haute fait souvent trouver le bug."
    reponse: vrai
    explication: "On voit l'écart entre ce qu'on croit et ce qui est écrit."
    phrase: "Un objet suffit : c'est l'explication qui aide."
---

## Définition

La méthode du **canard en plastique** : on explique son code **ligne par ligne**, à voix haute, à un canard (ou à n'importe quoi). En expliquant, on voit l'écart entre ce que le code **devrait** faire et ce qu'il **fait**.

## Analogie

Expliquer un exercice à un ami : souvent, on comprend son erreur avant qu'il ait dit un mot.

## En Java

```java
class Total {
    static int somme(int[] t) {
        int s = 0;
        // « Ensuite, je parcours de 1 jusqu'à la fin… » — ah, l'indice 0 est oublié !
        for (int i = 1; i < t.length; i++) s += t[i];
        return s;
    }
}
```

## Pièges courants

- Lire le code en silence, trop vite : on lit ce qu'on croit avoir écrit.
- Avoir honte de parler à un objet : c'est une technique reconnue.

## À retenir

- Expliquer son code à voix haute fait souvent trouver le bug.
- Un objet suffit : c'est l'explication qui aide.
