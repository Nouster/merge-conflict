---
mot: SURCOUCHE
titre: Surcouche
niveau: 2
voir_aussi: [ENVELOPPE, FACADE, ADAPTATEUR]
docs:
  - titre: Refactoring.Guru – Façade
    url: https://refactoring.guru/fr/design-patterns/facade
defis:
  - affirmation: "Une surcouche modifie le code de ce qu'elle recouvre."
    reponse: faux
    explication: "Elle s'ajoute par-dessus, sans le changer."
    phrase: "Une surcouche s'ajoute par-dessus sans modifier ce qu'elle recouvre."
  - affirmation: "Une surcouche peut cacher une bibliothèque pour pouvoir en changer plus tard."
    reponse: vrai
    explication: "Seule la surcouche connaît la bibliothèque."
    phrase: "Une surcouche permet de changer de bibliothèque à un seul endroit."
---

## Définition

Une **surcouche** est une couche de code **ajoutée par-dessus** un objet ou un système **sans le modifier** : pour le simplifier (Façade), le traduire (Adaptateur) ou l'enrichir (Décorateur).

## Analogie

Un film plastique sur un écran : il protège et peut s'enlever, l'écran reste le même.

## En Java

```java
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

// Surcouche maison au-dessus de l'API java.time : le reste du code ne voit qu'elle
class Dates {
    private static final DateTimeFormatter FR = DateTimeFormatter.ofPattern("dd/MM/yyyy");
    static String aujourdhui() { return LocalDate.now().format(FR); }
}
```

## Pièges courants

- Empiler les surcouches au point de ne plus savoir laquelle fait quoi.
- Laisser le code appeler à la fois la surcouche et ce qu'elle recouvre.

## À retenir

- Une surcouche s'ajoute par-dessus sans modifier ce qu'elle recouvre.
- Une surcouche permet de changer de bibliothèque à un seul endroit.
