---
mot: "ONE"
titre: "Un"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "En JPA, les collections `OneToMany` sont paresseuses par défaut."
    reponse: vrai
    explication: "Chargement à l'accès."
    phrase: "Paresseux par défaut."
  - affirmation: "`OneToMany` est chargée d'emblée par défaut."
    reponse: faux
    explication: "Paresseuse."
    phrase: "Charger tout avec `EAGER`."
---

## Définition

La relation **un-à-plusieurs** lie **un** parent à plusieurs enfants.

## Analogie

Un auteur et ses livres.

## En Java

```java
class Author { java.util.List<String> books = new java.util.ArrayList<>(); }
```

## Pièges courants

- Charger tout avec `EAGER`.
- Oublier le côté propriétaire.

## À retenir

- Paresseux par défaut.
- `mappedBy`.
