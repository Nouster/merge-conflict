---
mot: "SUPER"
titre: "super"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Le constructeur parent s'exécute avant celui de l'enfant."
    reponse: vrai
    explication: "Toujours."
    phrase: "Appelle le parent."
  - affirmation: "`super` appelle la méthode de l'enfant."
    reponse: faux
    explication: "Celle du parent."
    phrase: "Oublier d'appeler `super` quand le contrat l'exige."
---

## Définition

`super` désigne la **partie héritée** du parent : méthode ou constructeur.

## Analogie

Demander conseil au parent.

## En Java

```java
class Base { void close() { } }
class Child extends Base {
    void close() { super.close(); }   // puis le reste
}
```

## Pièges courants

- Oublier d'appeler `super` quand le contrat l'exige.
- En abuser pour contourner.

## À retenir

- Appelle le parent.
- En premier dans un constructeur.
