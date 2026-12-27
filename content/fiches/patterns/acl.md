---
mot: "ACL"
titre: "Couche anticorruption"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "La couche anticorruption traduit les concepts externes en concepts internes."
    reponse: vrai
    explication: "Aux frontières."
    phrase: "Elle protège le domaine."
  - affirmation: "Elle impose au domaine le modèle externe."
    reponse: faux
    explication: "Elle l'en protège."
    phrase: "Laisser le modèle externe entrer partout."
---

## Définition

La **couche anticorruption** **traduit** un modèle extérieur pour ne pas polluer le vôtre.

## Analogie

Un interprète à la frontière.

## En Java

```java
record External(String nm) { }
record Customer(String name) { }
class Translator { Customer of(External e) { return new Customer(e.nm()); } }   // traduction
```

## Pièges courants

- Laisser le modèle externe entrer partout.
- Y mettre du métier.

## À retenir

- Elle protège le domaine.
- Elle isole les changements.
