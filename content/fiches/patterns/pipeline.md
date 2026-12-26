---
mot: "PIPELINE"
titre: "Pipeline"
niveau: 2
voir_aussi: ["ORIGIN", "ACCEPT", "PREDICATE"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "Chaque étape ne connaît que son entrée et sa sortie."
    reponse: vrai
    explication: "Elle se teste seule."
    phrase: "Étapes indépendantes."
  - affirmation: "Toutes les étapes d'un pipeline s'exécutent sur l'entrée d'origine."
    reponse: faux
    explication: "Elles s'enchaînent."
    phrase: "Partager un état entre étapes."
---

## Définition

Un **pipeline** enchaîne des étapes, **la sortie de l'une étant l'entrée** de la suivante.

## Analogie

La chaîne de montage.

## En Java

```java
class Clean {
    String run(String s) {
        java.util.function.Function<String, String> f = String::trim;
        return f.andThen(String::toLowerCase).apply(s);   // étapes
    }
}
```

## Pièges courants

- Partager un état entre étapes.
- Ignorer les erreurs au milieu.

## À retenir

- Étapes indépendantes.
- Ordre explicite.
