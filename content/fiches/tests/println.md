---
mot: PRINTLN
titre: Débogage par affichage
niveau: 1
voir_aussi: [DEBUG, BREAKPOINT]
docs:
  - titre: Documentation Java – PrintStream.println
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/PrintStream.html#println(java.lang.String)
defis:
  - affirmation: "Les `System.out.println` de débogage peuvent rester dans le code livré."
    reponse: faux
    explication: "On les retire, ou on utilise un vrai journal."
    phrase: "On retire les affichages de débogage avant de livrer."
  - affirmation: "Afficher une variable permet de voir sa valeur à un moment précis."
    reponse: vrai
    explication: "C'est le débogage le plus simple."
    phrase: "Afficher une variable montre sa valeur à un moment précis."
---

## Définition

Le débogage par **affichage** consiste à écrire des valeurs dans la console avec `System.out.println` pour **suivre** ce que fait le programme. C'est rapide, mais à **retirer** une fois le bug trouvé.

## Analogie

Laisser des cailloux sur son chemin pour savoir par où on est passé.

## En Java

```java
class Remise {
    static int appliquer(int prix, int pourcent) {
        int reduction = prix * pourcent / 100;
        System.out.println("prix=" + prix + " reduction=" + reduction);   // affichage de débogage
        return prix - reduction;
    }
}
```

## Pièges courants

- Afficher sans dire quelle variable on affiche : `12` tout seul ne dit rien.
- Oublier les affichages de débogage dans le code livré.

## À retenir

- Afficher une variable montre sa valeur à un moment précis.
- On retire les affichages de débogage avant de livrer.
