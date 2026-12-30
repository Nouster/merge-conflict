---
mot: SOC
titre: Separation of Concerns (SoC)
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Separation of Concerns (SoC)
  url: https://en.wikipedia.org/wiki/Separation_of_concerns
defis:
- affirmation: Séparer le calcul de l'affichage permet de modifier l'un sans toucher à l'autre.
  reponse: vrai
  explication: Une partie, une préoccupation.
  phrase: Une partie, une préoccupation.
- affirmation: Mêler SQL, calcul et HTML dans une méthode facilite les changements.
  reponse: faux
  explication: Confier chaque sujet à sa propre partie.
  phrase: 'Mêler SQL, calcul et HTML dans une méthode : confier chaque sujet à sa propre partie.'
---

## Définition

La séparation des préoccupations consiste à **donner à chaque partie du code un seul sujet à traiter**. On peut alors changer l'affichage ou le stockage sans tout réécrire.

## Analogie

Au restaurant, le serveur prend la commande et le cuisinier prépare le plat.

## En Java

```java
class Demo {
    static int total(int[] prices) { // calcul métier seul
        int sum = 0;
        for (int p : prices) sum += p;
        return sum;
    }
    static String render(int total) { return "Total : " + total; } // affichage seul
}
```

## Pièges courants

- Mêler SQL, calcul et HTML dans une méthode : confier chaque sujet à sa propre partie.
- Découper par taille de fichier : découper par sujet traité.

## À retenir

- Une partie, une préoccupation.
- Les changements restent localisés.
