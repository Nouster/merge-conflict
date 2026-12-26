---
mot: "GODCLASS"
titre: "Classe dieu"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "RENAME"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Une classe dieu rend les changements risqués."
    reponse: vrai
    explication: "Tout y est mêlé."
    phrase: "Une classe, une responsabilité."
  - affirmation: "Une classe dieu facilite le travail en équipe."
    reponse: faux
    explication: "Elle provoque des conflits."
    phrase: "La nourrir encore « puisqu'elle a déjà tout »."
---

## Définition

La **classe dieu** **sait et fait presque tout** : tout changement passe par elle.

## Analogie

Un employé unique qui tient la caisse, la cuisine et les comptes.

## En Java

```java
class Manager {           // trop de sujets dans une classe
    void saveUser() { }
    void sendMail() { }
    void printInvoice() { }
}
```

## Pièges courants

- La nourrir encore « puisqu'elle a déjà tout ».
- La découper d'un coup sans tests.

## À retenir

- Une classe, une responsabilité.
- On extrait petit à petit.
