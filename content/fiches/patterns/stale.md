---
mot: "STALE"
titre: "Périmé"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Servir un peu de périmé peut être acceptable."
    reponse: vrai
    explication: "Selon le besoin."
    phrase: "La fraîcheur a un prix."
  - affirmation: "Un cache ne sert jamais de données périmées."
    reponse: faux
    explication: "Il le peut."
    phrase: "Ignorer la fraîcheur."
---

## Définition

Une donnée **périmée** (stale) **ne reflète plus** la source d'origine.

## Analogie

Un horaire affiché depuis l'an dernier.

## En Java

```java
class Entry {
    long loadedAt;
    boolean stale(long now) { return now - loadedAt > 60_000; }   // trop vieille
}
```

## Pièges courants

- Ignorer la fraîcheur.
- Invalider tout à chaque écriture.

## À retenir

- La fraîcheur a un prix.
- Choisir une durée.
