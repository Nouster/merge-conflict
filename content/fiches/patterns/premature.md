---
mot: PREMATURE
titre: Optimisation prématurée
niveau: 1
voir_aussi: [KISS, LISIBLE, YAGNI]
docs:
  - titre: Wikipédia – Optimisation de code
    url: https://fr.wikipedia.org/wiki/Optimisation_de_code
defis:
  - affirmation: "Il faut optimiser chaque ligne dès qu'on l'écrit."
    reponse: faux
    explication: "On mesure d'abord, on optimise seulement ce qui est lent."
    phrase: "On mesure d'abord, on optimise seulement ce qui est lent."
  - affirmation: "Une optimisation prématurée rend souvent le code moins lisible."
    reponse: vrai
    explication: "Pour un gain qu'on n'a pas mesuré."
    phrase: "Une optimisation prématurée rend souvent le code moins lisible."
---

## Définition

Une optimisation **prématurée** rend rapide un code **avant de savoir s'il est lent**. On perd du temps et de la lisibilité pour un gain souvent nul. La règle : **mesurer d'abord**, optimiser ensuite le vrai point lent.

## Analogie

Refaire l'isolation de toute la maison alors que le froid vient d'une seule fenêtre mal fermée.

## En Java

```java
class Moyenne {
    // Lisible : on optimisera si une mesure montre que c'est lent
    static double de(int[] notes) {
        int somme = 0;
        for (int n : notes) somme += n;
        return (double) somme / notes.length;
    }
}
```

## Pièges courants

- Optimiser sans avoir mesuré où le programme perd du temps.
- Sacrifier la lisibilité pour un gain invisible.

## À retenir

- On mesure d'abord, on optimise seulement ce qui est lent.
- Une optimisation prématurée rend souvent le code moins lisible.
