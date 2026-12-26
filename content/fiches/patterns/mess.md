---
mot: "MESS"
titre: "Fouillis"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "RENAME"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Nettoyer un peu à chaque changement limite le désordre."
    reponse: vrai
    explication: "C'est la règle du scout."
    phrase: "Ranger un peu à chaque passage."
  - affirmation: "Le désordre disparaît sans effort."
    reponse: faux
    explication: "Il faut le traiter."
    phrase: "Ajouter encore sans ranger."
---

## Définition

Un **fouillis** (mess) est un code **sans structure** que personne n'ose toucher.

## Analogie

Un tiroir où tout est mêlé.

## En Java

```java
class Messy {
    int a, b, c;            // noms vides de sens
    void go() { a = b + c; }
}
```

## Pièges courants

- Ajouter encore sans ranger.
- Vouloir tout réécrire d'un coup.

## À retenir

- Ranger un peu à chaque passage.
- La structure évite le désordre.
