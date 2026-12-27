---
mot: "SEAM"
titre: "Couture"
niveau: 3
voir_aussi: ["DATACLASS", "KATA", "HARDCODE"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Une méthode redéfinissable offre une couture pour les tests."
    reponse: vrai
    explication: "Sous-classe."
    phrase: "Pour tester."
  - affirmation: "Une couture impose de modifier l'appelant."
    reponse: faux
    explication: "Non."
    phrase: "Ouvrir des coutures partout."
---

## Définition

Une **couture** permet de **changer un comportement** sans éditer le code.

## Analogie

Une couture qu'on peut découdre.

## En Java

```java
class Seam { protected long now() { return System.currentTimeMillis(); } }
```

## Pièges courants

- Ouvrir des coutures partout.
- Rester au code figé.

## À retenir

- Pour tester.
- Puis refactorer.
