---
mot: "SHALLOW"
titre: "Superficielle"
niveau: 3
voir_aussi: ["METHOD", "PRODUCER", "PROVIDER"]
docs:
  - titre: "Refactoring.Guru – Patrons de création"
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "Modifier un élément partagé se voit des deux côtés."
    reponse: vrai
    explication: "Références communes."
    phrase: "Références."
  - affirmation: "La copie superficielle clone les éléments."
    reponse: faux
    explication: "Non."
    phrase: "Croire les éléments copiés."
---

## Définition

Une copie **superficielle** duplique le **conteneur**, pas les éléments.

## Analogie

Une photocopie d'un index, pas des livres.

## En Java

```java
class Shal { java.util.List<int[]> copy(java.util.List<int[]> in) { return new java.util.ArrayList<>(in); } }
```

## Pièges courants

- Croire les éléments copiés.
- Partager des mutables.

## À retenir

- Références.
- Copie profonde si besoin.
