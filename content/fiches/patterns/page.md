---
mot: "PAGE"
titre: "Page"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "La pagination évite de charger tout le résultat."
    reponse: vrai
    explication: "Moins de mémoire."
    phrase: "Toujours une taille maximale."
  - affirmation: "Sans tri stable, les pages restent fiables."
    reponse: faux
    explication: "Elles peuvent se chevaucher."
    phrase: "Renvoyer toute la table."
---

## Définition

Une **page** est une **portion** d'une liste de résultats.

## Analogie

Une page d'annuaire.

## En Java

```java
record Page(int number, int size) {
    int offset() { return number * size; }   // premier élément
}
```

## Pièges courants

- Renvoyer toute la table.
- Ne pas limiter la taille demandée.

## À retenir

- Toujours une taille maximale.
- Un ordre stable.
