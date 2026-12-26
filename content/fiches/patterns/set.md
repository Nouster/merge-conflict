---
mot: "SET"
titre: "Ensemble"
niveau: 1
voir_aussi: ["PATTERN", "ACTOR", "GOF"]
docs:
  - titre: "OMG – Spécification UML"
    url: https://www.omg.org/spec/UML/
defis:
  - affirmation: "`add` renvoie `false` si l'élément est déjà présent."
    reponse: vrai
    explication: "Rien n'est ajouté."
    phrase: "Pas de doublon."
  - affirmation: "Un `HashSet` garde l'ordre d'insertion."
    reponse: faux
    explication: "L'ordre n'est pas garanti."
    phrase: "Compter sur l'ordre d'un `HashSet`."
---

## Définition

Un **ensemble** (`Set`) est une collection **sans doublons**.

## Analogie

Un trousseau où chaque clé est unique.

## En Java

```java
class Tags {
    java.util.Set<String> tags = new java.util.HashSet<>();
    void demo() { tags.add("a"); tags.add("a"); }   // une seule fois
}
```

## Pièges courants

- Compter sur l'ordre d'un `HashSet`.
- Modifier un élément déjà rangé et ne plus le retrouver.

## À retenir

- Pas de doublon.
- `contains` est rapide avec `HashSet`.
