---
mot: "ACTIVE"
titre: "Actif"
niveau: 2
voir_aussi: ["VALUE", "TIMEOUT", "BREAKER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Active Record couple le modèle à la base."
    reponse: vrai
    explication: "Contrairement au Repository."
    phrase: "Simple pour du CRUD."
  - affirmation: "Active Record sépare modèle et stockage."
    reponse: faux
    explication: "Il les réunit."
    phrase: "Mêler métier complexe et SQL."
---

## Définition

**Active Record** : l'objet **porte ses données et ses accès à la base**.

## Analogie

Un dossier qui sait se classer.

## En Java

```java
class User {
    String name;
    void save() { }   // se persiste lui-même
}
```

## Pièges courants

- Mêler métier complexe et SQL.
- Croire qu'il convient à tous les domaines.

## À retenir

- Simple pour du CRUD.
- Couplé à la base.
