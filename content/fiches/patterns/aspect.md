---
mot: "ASPECT"
titre: "Aspect"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "La journalisation est un cas typique d'aspect."
    reponse: vrai
    explication: "Elle concerne tout le code."
    phrase: "Un aspect traverse les couches."
  - affirmation: "Un aspect sert à écrire la logique métier principale."
    reponse: faux
    explication: "Il gère le transverse."
    phrase: "Y cacher de la logique métier."
---

## Définition

Un **aspect** regroupe un **comportement transverse** appliqué à plusieurs classes.

## Analogie

Le portique de sécurité commun à toutes les portes.

## En Java

```java
interface Aspect { void before(); }
class Audit implements Aspect {
    public void before() { System.out.println("appel"); }   // ajouté autour des appels
}
```

## Pièges courants

- Y cacher de la logique métier.
- Multiplier les aspects impossibles à suivre.

## À retenir

- Un aspect traverse les couches.
- Journalisation, transactions.
