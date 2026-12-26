---
mot: "RESPONSE"
titre: "Réponse"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Chain Of Responsibility"
    url: https://refactoring.guru/fr/design-patterns/chain-of-responsibility
defis:
  - affirmation: "Le code de statut dit si la demande a réussi."
    reponse: vrai
    explication: "Il précède le corps."
    phrase: "Une réponse a un statut."
  - affirmation: "Une réponse HTTP n'a jamais de statut."
    reponse: faux
    explication: "Elle en a toujours un."
    phrase: "Renvoyer 200 pour une erreur."
---

## Définition

La **réponse** est ce que le serveur **renvoie à une demande** : statut, en-têtes, corps.

## Analogie

Le colis renvoyé après la commande.

## En Java

```java
record Response(int status, String body) { }   // statut + corps
class Handler {
    Response ok() { return new Response(200, "fait"); }
}
```

## Pièges courants

- Renvoyer 200 pour une erreur.
- Exposer des détails internes dans le message d'erreur.

## À retenir

- Une réponse a un statut.
- Le client agit selon lui.
