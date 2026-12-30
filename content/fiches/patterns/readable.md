---
mot: "READABLE"
titre: "Lisible"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "RENAME"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un bon nom évite souvent un commentaire."
    reponse: vrai
    explication: "Il explique le code."
    phrase: "Les noms portent le sens."
  - affirmation: "Le code le plus court est toujours le plus lisible."
    reponse: faux
    explication: "La clarté prime."
    phrase: "Écrire des astuces que seul l'auteur comprend."
---

## Définition

Un code **lisible** se comprend **vite** par un autre développeur.

## Analogie

Une notice claire avec des titres.

## En Java

```java
class User {
    int age;
    boolean isAdult() { return age >= 18; }   // le nom dit la règle
}
```

## Pièges courants

- Écrire des astuces que seul l'auteur comprend.
- Commenter un mauvais nom au lieu de le changer.

## À retenir

- Les noms portent le sens.
- On lit plus qu'on écrit.
