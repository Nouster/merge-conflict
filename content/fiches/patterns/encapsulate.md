---
mot: "ENCAPSULATE"
titre: "Encapsuler"
niveau: 2
voir_aussi: ["PATTERN", "CLASS"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Une méthode peut refuser une valeur invalide."
    reponse: vrai
    explication: "Le champ public non."
    phrase: "Protéger les règles."
  - affirmation: "Encapsuler signifie tout rendre public."
    reponse: faux
    explication: "Non."
    phrase: "Exposer les champs."
---

## Définition

**Encapsuler** : **cacher l'état** et ne laisser passer que des opérations sûres.

## Analogie

Un distributeur : on ne touche pas la caisse.

## En Java

```java
class Account {
    private int balance;                                   // caché
    void deposit(int a) { if (a > 0) balance += a; }
}
```

## Pièges courants

- Exposer les champs.
- Ajouter des setters pour tout.

## À retenir

- Protéger les règles.
- Offrir des méthodes métier.
