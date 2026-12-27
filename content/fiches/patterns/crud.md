---
mot: "CRUD"
titre: "CRUD"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Une application métier va souvent au-delà du CRUD."
    reponse: vrai
    explication: "Des intentions."
    phrase: "Quatre opérations."
  - affirmation: "CRUD décrit cinq opérations."
    reponse: faux
    explication: "Quatre."
    phrase: "Exposer le CRUD comme seul métier."
---

## Définition

**CRUD** : **créer, lire, mettre à jour, supprimer**.

## Analogie

Le classeur : ajouter, consulter, corriger, jeter.

## En Java

```java
interface Repo {
    void create(String s); String read(long id); void update(long id, String s); void delete(long id);
}
```

## Pièges courants

- Exposer le CRUD comme seul métier.
- Ignorer les droits.

## À retenir

- Quatre opérations.
- Souvent une API REST.
