---
mot: "SHIM"
titre: "Cale de compatibilité"
niveau: 1
voir_aussi: ["TARGET", "WRAP", "LAYER"]
docs:
  - titre: "Refactoring.Guru – Adapter"
    url: https://refactoring.guru/fr/design-patterns/adapter
defis:
  - affirmation: "Un shim permet de migrer sans casser les appelants."
    reponse: vrai
    explication: "L'ancienne signature reste."
    phrase: "Un shim est temporaire."
  - affirmation: "Un shim sert à ajouter des fonctions métier."
    reponse: faux
    explication: "Il assure la compatibilité."
    phrase: "Le laisser en place pour toujours."
---

## Définition

Un **shim** est une **petite couche de compatibilité** entre un ancien et un nouveau code.

## Analogie

Une cale sous un pied de table.

## En Java

```java
class NewMailer { void send(String to, String body) { } }
class OldMailer {                      // shim : ancienne signature conservée
    private final NewMailer mailer = new NewMailer();
    void mail(String to) { mailer.send(to, ""); }
}
```

## Pièges courants

- Le laisser en place pour toujours.
- Y ajouter des fonctionnalités.

## À retenir

- Un shim est temporaire.
- Il ne fait que traduire.
