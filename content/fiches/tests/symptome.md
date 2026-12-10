---
mot: SYMPTOME
titre: Symptôme d'un bug
niveau: 1
voir_aussi: [CAUSE, BUG, HYPOTHESE]
docs:
  - titre: Wikipédia – Bogue
    url: https://fr.wikipedia.org/wiki/Bogue_(informatique)
defis:
  - affirmation: "Faire disparaître le symptôme suffit à corriger le bug."
    reponse: faux
    explication: "La cause reste et ressortira ailleurs."
    phrase: "Faire disparaître le symptôme ne corrige pas la cause."
  - affirmation: "Un symptôme peut apparaître loin de la ligne fautive."
    reponse: vrai
    explication: "Une valeur fausse voyage dans le programme."
    phrase: "Un symptôme peut apparaître loin de la ligne fautive."
---

## Définition

Le **symptôme** est ce qu'on **voit** d'un bug : un total faux, un écran vide, une exception. Ce n'est pas la cause. On le décrit précisément pour pouvoir remonter jusqu'à l'origine.

## Analogie

La fièvre : elle signale une maladie, elle n'en est pas la cause.

## En Java

```java
class Moyenne {
    static double de(int[] notes) {
        int somme = 0;
        for (int n : notes) somme += n;
        return somme / notes.length;   // cause : division entière (symptôme : 12.0 au lieu de 12.5)
    }
}
```

## Pièges courants

- Masquer le symptôme avec un `if` de rattrapage au lieu de chercher la cause.
- Décrire un bug vaguement (« ça marche pas ») au lieu du symptôme précis.

## À retenir

- Faire disparaître le symptôme ne corrige pas la cause.
- Un symptôme peut apparaître loin de la ligne fautive.
