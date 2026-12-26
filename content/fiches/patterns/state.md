---
mot: "STATE"
titre: "State"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – State"
    url: https://refactoring.guru/fr/design-patterns/state
defis:
  - affirmation: "Un état peut décider de l'état suivant."
    reponse: vrai
    explication: "Il connaît la transition."
    phrase: "Un état, un objet."
  - affirmation: "Le patron State sert à choisir un algorithme de tri."
    reponse: faux
    explication: "C'est plutôt Strategy."
    phrase: "Multiplier les `if` sur un drapeau."
---

## Définition

Le patron **State** fait **changer le comportement** d'un objet selon son état interne.

## Analogie

Un distributeur qui réagit différemment sans pièce ou avec.

## En Java

```java
interface Light { Light next(); }
class Red implements Light {
    public Light next() { return new Green(); }   // l'état choisit la suite
}
class Green implements Light {
    public Light next() { return new Red(); }
}
```

## Pièges courants

- Multiplier les `if` sur un drapeau.
- Confondre avec Strategy, choisie de l'extérieur.

## À retenir

- Un état, un objet.
- Les transitions sont explicites.
