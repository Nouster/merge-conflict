---
mot: "TELL"
titre: "Dire"
niveau: 2
voir_aussi: ["EXPLICIT", "POSTEL", "HOLLYWOOD"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "L'objet protège ses règles quand on lui ordonne."
    reponse: vrai
    explication: "Il décide."
    phrase: "Comportement près des données."
  - affirmation: "Il faut lire le solde puis le modifier dehors."
    reponse: faux
    explication: "L'objet le fait."
    phrase: "Lire les champs puis décider dehors."
---

## Définition

**Tell, don't ask** : **demander à l'objet d'agir**.

## Analogie

Demander au chef de cuisiner, pas inspecter son frigo.

## En Java

```java
class Account {
    private int balance = 100;
    void withdraw(int amount) { if (amount <= balance) balance -= amount; }   // l'objet décide
}
```

## Pièges courants

- Lire les champs puis décider dehors.
- Exposer des setters.

## À retenir

- Comportement près des données.
- Moins de getters.
