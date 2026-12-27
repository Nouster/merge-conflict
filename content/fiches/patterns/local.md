---
mot: "LOCAL"
titre: "Local"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un appel distant peut échouer là où un appel local ne le peut pas."
    reponse: vrai
    explication: "Réseau."
    phrase: "Rapide et fiable."
  - affirmation: "Une variable locale est visible partout."
    reponse: faux
    explication: "Dans son bloc."
    phrase: "Traiter un appel distant comme local."
---

## Définition

**Local** désigne ce qui reste **dans le même processus** ou bloc.

## Analogie

Appeler un voisin de palier.

## En Java

```java
class Calc {
    int sum() { int total = 0; return total; }   // variable locale
}
```

## Pièges courants

- Traiter un appel distant comme local.
- Élargir la portée sans raison.

## À retenir

- Rapide et fiable.
- Pas de réseau.
