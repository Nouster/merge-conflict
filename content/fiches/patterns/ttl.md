---
mot: "TTL"
titre: "TTL"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un TTL identique partout peut provoquer une avalanche."
    reponse: vrai
    explication: "Ajouter du bruit."
    phrase: "Borner la fraîcheur."
  - affirmation: "Le TTL garantit des données exactes."
    reponse: faux
    explication: "Il borne l'âge."
    phrase: "Un TTL infini par oubli."
---

## Définition

Le **TTL** est la **durée de vie** d'une donnée avant expiration.

## Analogie

La date de péremption.

## En Java

```java
class Item {
    long expiresAt;
    boolean expired(long now) { return now >= expiresAt; }
}
```

## Pièges courants

- Un TTL infini par oubli.
- Tous expirent au même instant.

## À retenir

- Borner la fraîcheur.
- Ajouter un peu d'aléa.
