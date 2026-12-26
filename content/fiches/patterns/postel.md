---
mot: "POSTEL"
titre: "Loi de Postel"
niveau: 2
voir_aussi: ["EXPLICIT", "HOLLYWOOD", "TELL"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "La tolérance ne dispense pas de valider."
    reponse: vrai
    explication: "La sécurité prime."
    phrase: "Strict en sortie."
  - affirmation: "Le principe demande d'accepter tout sans contrôle."
    reponse: faux
    explication: "On valide."
    phrase: "Accepter des données dangereuses."
---

## Définition

La **loi de Postel** : **prudent en émission, tolérant en réception**.

## Analogie

Parler clairement et comprendre les accents.

## En Java

```java
class Input {
    String clean(String s) { return s.strip().toLowerCase(); }   // tolérant à l'entrée
}
```

## Pièges courants

- Accepter des données dangereuses.
- Émettre des formats approximatifs.

## À retenir

- Strict en sortie.
- Souple en entrée.
