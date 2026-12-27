---
mot: COUPLING
titre: "Couplage"
niveau: 1
voir_aussi: ["INTERFACE", "WIRING"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "Un couplage faible rend un composant plus facile à remplacer."
    reponse: vrai
    explication: "Il dépend moins des détails des autres composants."
    phrase: "Viser un couplage faible"
  - affirmation: "Un couplage fort facilite le remplacement d'un composant."
    reponse: faux
    explication: "Il rend au contraire le remplacement difficile."
    phrase: "Le couplage est toujours bon"
---

## Définition

Degré de **dépendance** entre deux composants. Un couplage faible facilite les changements.

## Analogie

Comme un appareil électrique branché sur une prise standard plutôt que soudé au mur.

## En pratique

```text
Couplage fort : la classe connaît une implémentation précise
Couplage faible : elle ne connaît qu'une interface
```

## Pièges courants

- Le couplage est toujours bon
- Le couplage est un bug de syntaxe

## À retenir

- Viser un couplage faible
- Dépendre d'interfaces
