---
mot: AUTOMATE
titre: Automate (machine à états)
niveau: 3
voir_aussi: [ETAT, CONTEXTE, EVENEMENT]
docs:
  - titre: Refactoring.Guru – État
    url: https://refactoring.guru/fr/design-patterns/state
defis:
  - affirmation: "Un automate peut passer de n'importe quel état à n'importe quel autre."
    reponse: faux
    explication: "Seulement par les transitions prévues."
    phrase: "On ne passe d'un état à l'autre que par les transitions prévues."
  - affirmation: "Le patron État transforme chaque état d'un automate en classe."
    reponse: vrai
    explication: "Chaque classe sait vers où elle peut aller."
    phrase: "Le patron État transforme chaque état en classe."
---

## Définition

Un **automate** (machine à états) a un nombre fini d'**états** et des **passages** autorisés entre eux, déclenchés par des événements. Le patron **État** en fait du code : **une classe par état**, qui décide de l'état suivant.

## Analogie

Un distributeur de boissons : attente de pièce, choix, distribution. On ne peut pas recevoir une canette sans avoir payé.

## En Java

```java
enum Commande {
    CREEE, PAYEE, EXPEDIEE, LIVREE;

    Commande suivante() {                 // seuls les passages prévus existent
        return switch (this) {
            case CREEE -> PAYEE;
            case PAYEE -> EXPEDIEE;
            case EXPEDIEE, LIVREE -> LIVREE;
        };
    }
}
```

## Pièges courants

- Gérer les états avec des booléens (`estPayee`, `estExpediee`…) : des combinaisons impossibles deviennent possibles.
- Autoriser un passage que le dessin de l'automate ne prévoit pas.

## À retenir

- Le patron État transforme chaque état en classe.
- On ne passe d'un état à l'autre que par les transitions prévues.
