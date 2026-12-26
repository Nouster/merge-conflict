---
mot: "IDENTITY"
titre: "Identité"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Deux entités au même contenu restent distinctes."
    reponse: vrai
    explication: "Identifiants différents."
    phrase: "Entité : par identité."
  - affirmation: "L'égalité de contenu définit une entité."
    reponse: faux
    explication: "C'est l'identité."
    phrase: "Comparer des entités par tous les champs."
---

## Définition

L'**identité** distingue un objet **malgré ses changements**.

## Analogie

Le numéro de sécurité sociale.

## En Java

```java
class Entity { long id; @Override public boolean equals(Object o) { return o instanceof Entity e && e.id == id; } @Override public int hashCode() { return Long.hashCode(id); } }
```

## Pièges courants

- Comparer des entités par tous les champs.
- Changer l'identifiant.

## À retenir

- Entité : par identité.
- Valeur : par contenu.
