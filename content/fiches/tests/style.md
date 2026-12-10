---
mot: STYLE
titre: Guide de style
niveau: 3
voir_aussi: [CHECKSTYLE, FORMATAGE, NOMMAGE]
docs:
  - titre: Google Java Style Guide
    url: https://google.github.io/styleguide/javaguide.html
defis:
  - affirmation: "Chaque développeur peut suivre son propre style dans un projet."
    reponse: faux
    explication: "Un style commun rend le code lisible par toute l'équipe."
    phrase: "Un style commun rend le code lisible par toute l'équipe."
  - affirmation: "Un guide de style se vérifie par un outil plutôt qu'en revue."
    reponse: vrai
    explication: "Checkstyle, Spotless."
    phrase: "Un guide de style se vérifie par un outil."
---

## Définition

Un **guide de style** fixe les **règles communes** d'écriture du code : nommage, accolades, ordre des membres, longueur des lignes. Un style **unique** rend le code de toute l'équipe aussi lisible que le sien.

## Analogie

L'orthographe et la ponctuation : tout le monde suit les mêmes règles, et on se lit sans effort.

## En Java

```java
// Style Google : classes en PascalCase, méthodes et variables en camelCase, constantes en MAJUSCULES
class FactureClient {
    static final double TAUX_TVA = 0.2;

    double montantTtc(double montantHt) {
        return montantHt * (1 + TAUX_TVA);
    }
}
```

## Pièges courants

- Laisser chacun écrire à sa façon : le code devient un patchwork.
- Faire respecter le style à la main en revue.

## À retenir

- Un style commun rend le code lisible par toute l'équipe.
- Un guide de style se vérifie par un outil.
