---
mot: "PIPE"
titre: "Tube"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "`andThen` compose deux fonctions Java."
    reponse: vrai
    explication: "La seconde reçoit le résultat de la première."
    phrase: "Chaque étape est indépendante."
  - affirmation: "Dans un tube, toutes les étapes lisent la même entrée d'origine."
    reponse: faux
    explication: "Chacune lit la sortie de la précédente."
    phrase: "Partager un état entre les étapes."
---

## Définition

Un **pipe** relie des étapes : la **sortie de l'une devient l'entrée de la suivante**.

## Analogie

Une chaîne de montage où la pièce passe de poste en poste.

## En Java

```java
class Pipeline {
    String run(String s) {
        java.util.function.Function<String, String> trim = String::trim;
        return trim.andThen(String::toUpperCase).apply(s);   // étapes chaînées
    }
}
```

## Pièges courants

- Partager un état entre les étapes.
- Faire des étapes qui exigent un format différent sans conversion.

## À retenir

- Chaque étape est indépendante.
- On les compose dans l'ordre voulu.
