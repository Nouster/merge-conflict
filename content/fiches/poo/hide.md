---
mot: HIDE
titre: "Masquer"
niveau: 1
voir_aussi: [PRIVATE, GETTER]
docs:
  - titre: "The Java Tutorials – Controlling Access"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html
defis:
  - affirmation: "Un détail caché peut changer sans toucher les appelants."
    reponse: vrai
    explication: "C'est l'intérêt du masquage."
    phrase: "On montre ce que fait l'objet, pas comment."
  - affirmation: "Des champs `public` protègent mieux l'objet."
    reponse: faux
    explication: "N'importe qui pourrait les modifier."
    phrase: "Exposer chaque champ avec un setter automatique."
---

## Définition

Masquer, c'est **cacher les détails internes** d'une classe pour pouvoir les changer sans casser les appelants. En héritage, un champ ou une méthode `static` redéclaré dans la fille **masque** celui de la mère : le choix se fait à la compilation.

## Analogie

Le capot d'une voiture : on conduit sans toucher au moteur.

## En Java

```java
class Minuteur {
  private int millis; // détail caché
  public int secondes() { return millis / 1000; }
}
```

## Pièges courants

- Exposer chaque champ avec un setter automatique.
- Renvoyer directement une collection interne modifiable.

## À retenir

- On montre ce que fait l'objet, pas comment.
- `private` est le premier outil.
