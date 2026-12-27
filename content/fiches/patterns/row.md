---
mot: "ROW"
titre: "Ligne"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "`SELECT FOR UPDATE` verrouille les lignes lues."
    reponse: vrai
    explication: "Jusqu'au commit."
    phrase: "Verrou de ligne."
  - affirmation: "Il verrouille toujours la base entière."
    reponse: faux
    explication: "Les lignes."
    phrase: "Charger des millions de lignes."
---

## Définition

Une **ligne** est un **enregistrement** d'une table.

## Analogie

Une ligne d'un tableur.

## En Java

```java
record Row(long id, String name) { }
```

## Pièges courants

- Charger des millions de lignes.
- Verrouiller large.

## À retenir

- Verrou de ligne.
- Pagination.
