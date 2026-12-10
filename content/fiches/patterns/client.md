---
mot: CLIENT
titre: Client (d'un patron)
niveau: 2
voir_aussi: [FACADE, PROXY, HEXAGONALE]
docs:
  - titre: Refactoring.Guru – Façade
    url: https://refactoring.guru/fr/design-patterns/facade
defis:
  - affirmation: "Le client doit connaître toutes les classes du patron qu'il utilise."
    reponse: faux
    explication: "Il n'en connaît que l'interface."
    phrase: "Le client ne connaît que l'interface du patron."
  - affirmation: "Un test peut jouer le rôle de client."
    reponse: vrai
    explication: "Il utilise le code comme le ferait l'application."
    phrase: "Un test peut jouer le rôle de client."
---

## Définition

Dans les diagrammes du GoF, le **client** est le **code qui utilise** le patron, sans connaître ses détails : il ne voit qu'une interface. En architecture hexagonale, les clients sont ce qui appelle l'application de l'extérieur : un navigateur, une autre appli, un test.

## Analogie

Le client d'un restaurant : il lit le menu et commande, sans entrer en cuisine.

## En Java

```java
interface Notification { void envoyer(String texte); }

class Inscription {   // le client : il ne connaît que l'interface
    private final Notification notif;
    Inscription(Notification n) { this.notif = n; }
    void valider(String email) { notif.envoyer("Bienvenue " + email); }
}
```

## Pièges courants

- Laisser le client dépendre des classes concrètes du patron.
- Confondre le client du patron avec le client au sens « utilisateur humain ».

## À retenir

- Le client ne connaît que l'interface du patron.
- Un test peut jouer le rôle de client.
