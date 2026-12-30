---
mot: "ACCESSOR"
titre: "Accesseur"
niveau: 1
voir_aussi: ["CREATOR", "SINGLETON", "EAGER"]
docs:
  - titre: "Refactoring.Guru – Patrons de création"
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "Un record Java fournit un accesseur par composant."
    reponse: vrai
    explication: "Automatiquement."
    phrase: "Exposer le strict nécessaire."
  - affirmation: "Un accesseur doit modifier le champ."
    reponse: faux
    explication: "Il le lit."
    phrase: "Générer des getters et setters pour tout."
---

## Définition

Un **accesseur** donne **accès en lecture** à un champ.

## Analogie

Une vitrine : on regarde sans toucher.

## En Java

```java
class Account {
    private int balance;
    int balance() { return balance; }   // accesseur
}
```

## Pièges courants

- Générer des getters et setters pour tout.
- Renvoyer une liste interne modifiable.

## À retenir

- Exposer le strict nécessaire.
- Un record les crée seul.
