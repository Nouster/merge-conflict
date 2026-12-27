---
mot: "MUTEX"
titre: "Mutex"
niveau: 2
voir_aussi: ["RELEASE", "TOOLKIT", "REUSING"]
docs:
  - titre: "Refactoring.Guru – Patrons de création"
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "Sans exclusion, `n++` concurrent perd des mises à jour."
    reponse: vrai
    explication: "Ce n'est pas atomique."
    phrase: "Exclusion mutuelle."
  - affirmation: "Un mutex laisse entrer tous les threads."
    reponse: faux
    explication: "Un seul."
    phrase: "Verrouiller trop large."
---

## Définition

Un **mutex** n'autorise qu'**un thread à la fois** dans une section.

## Analogie

La clé des toilettes d'un café.

## En Java

```java
class Count {
    private int n;
    synchronized void add() { n++; }   // un seul à la fois
}
```

## Pièges courants

- Verrouiller trop large.
- Oublier un accès non protégé.

## À retenir

- Exclusion mutuelle.
- Sections courtes.
