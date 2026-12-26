---
mot: "SPROUT"
titre: "Sprout method"
niveau: 2
voir_aussi: ["PARAMETER", "REPLACE", "STRANGLER"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "La nouvelle méthode se teste même si l'ancienne ne se teste pas."
    reponse: vrai
    explication: "Elle est isolée."
    phrase: "Le neuf est testé."
  - affirmation: "Cette technique réécrit toute la classe."
    reponse: faux
    explication: "Elle ajoute peu."
    phrase: "Mêler le neuf à l'ancien."
---

## Définition

La **méthode germée** : écrire le **code neuf à part**, testé, puis l'appeler depuis l'ancien.

## Analogie

Greffer une branche saine.

## En Java

```java
class Legacy {
    void post(java.util.List<String> entries) { add(unique(entries)); }   // appel ajouté
    java.util.List<String> unique(java.util.List<String> in) { return in.stream().distinct().toList(); }
    void add(java.util.List<String> e) { }
}
```

## Pièges courants

- Mêler le neuf à l'ancien.
- Ne pas tester la nouvelle méthode.

## À retenir

- Le neuf est testé.
- L'ancien change d'une ligne.
