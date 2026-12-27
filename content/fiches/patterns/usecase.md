---
mot: "USECASE"
titre: "Cas d'utilisation"
niveau: 2
voir_aussi: ["VALUE", "TIMEOUT", "BREAKER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Le cas d'utilisation ne dépend ni du web ni de la base."
    reponse: vrai
    explication: "Il passe par des ports."
    phrase: "Un par intention."
  - affirmation: "Il dessine les écrans."
    reponse: faux
    explication: "La présentation le fait."
    phrase: "Y mettre du web ou du SQL."
---

## Définition

Un **cas d'utilisation** **orchestre** une intention de l'utilisateur dans l'application.

## Analogie

La recette « inscrire un membre ».

## En Java

```java
class RegisterUser {
    interface Users { void add(String email); }
    void execute(String email, Users users) { users.add(email); }   // intention
}
```

## Pièges courants

- Y mettre du web ou du SQL.
- En faire un service fourre-tout.

## À retenir

- Un par intention.
- Testable sans infrastructure.
