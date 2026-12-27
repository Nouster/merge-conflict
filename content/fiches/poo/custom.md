---
mot: CUSTOM
titre: "Exception personnalisée"
niveau: 2
voir_aussi: [EXCEPTION, CHECKED]
docs:
  - titre: "The Java Tutorials – What Is an Exception?"
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/definition.html
defis:
  - affirmation: "On peut créer ses propres exceptions."
    reponse: vrai
    explication: "Il suffit d'étendre une classe d'exception."
    phrase: "Un nom métier parle mieux."
  - affirmation: "Toute exception personnalisée est contrôlée."
    reponse: faux
    explication: "Cela dépend de la classe parente."
    phrase: "Créer une classe d'exception pour chaque message différent."
---

## Définition

Une exception personnalisée est **une classe d'exception écrite pour le métier**.

## Analogie

Un voyant dédié plutôt qu'une alarme unique.

## En Java

```java
class SoldeInsuffisant extends RuntimeException {
  SoldeInsuffisant(String m) { super(m); }
}
```

## Pièges courants

- Créer une classe d'exception pour chaque message différent.
- Oublier le constructeur qui accepte une cause.

## À retenir

- Un nom métier parle mieux.
- Elle hérite d'`Exception` ou de `RuntimeException`.
