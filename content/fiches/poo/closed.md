---
mot: CLOSED
titre: "Fermé à la modification"
niveau: 3
voir_aussi: [OPEN, SOLID]
docs:
  - titre: "The Java Tutorials – Inheritance"
    url: https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html
defis:
  - affirmation: "Le principe vise à éviter de retoucher le code qui marche."
    reponse: vrai
    explication: "Il se complète avec « ouvert »."
    phrase: "La modification reste pour les bugs."
  - affirmation: "Un flux consommé peut être relu."
    reponse: faux
    explication: "Il est fermé après usage."
    phrase: "Croire que « fermé » interdit toute correction."
---

## Définition

« Fermé » signifie qu'on **n'a pas besoin de réécrire** du code éprouvé pour ajouter un cas. Un flux déjà consommé est aussi « fermé ».

## Analogie

Un livre imprimé auquel on ajoute un tome.

## En Java

```java
sealed interface Forme permits Rond {}
record Rond(double r) implements Forme {}
```

## Pièges courants

- Croire que « fermé » interdit toute correction.
- Réutiliser un flux terminé.

## À retenir

- La modification reste pour les bugs.
- L'extension ajoute les cas.
