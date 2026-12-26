---
mot: "INIT"
titre: "Initialisation"
niveau: 1
voir_aussi: ["CREATOR", "SINGLETON", "EAGER"]
docs:
  - titre: "Refactoring.Guru – Patrons de création"
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "Un constructeur doit laisser l'objet prêt à l'emploi."
    reponse: vrai
    explication: "Sinon on l'utilise trop tôt."
    phrase: "Le constructeur rend l'objet utilisable."
  - affirmation: "Il est conseillé d'appeler des méthodes redéfinissables dans un constructeur."
    reponse: faux
    explication: "La sous-classe n'est pas encore prête."
    phrase: "Laisser un objet à moitié initialisé."
---

## Définition

L'**initialisation** met un objet ou un programme **dans son état de départ**.

## Analogie

Installer la table avant le repas.

## En Java

```java
class Server {
    private final int port;
    Server(int port) { this.port = port; }   // état de départ
}
```

## Pièges courants

- Laisser un objet à moitié initialisé.
- Appeler une méthode redéfinissable depuis le constructeur.

## À retenir

- Le constructeur rend l'objet utilisable.
- Des champs `final` aident.
