---
mot: "RETURN"
titre: "return"
niveau: 1
voir_aussi: ["ENUM", "SCOPE", "VOID"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "`return` arrête immédiatement la méthode."
    reponse: vrai
    explication: "La suite n'est pas exécutée."
    phrase: "Une sortie tôt aplatit le code."
  - affirmation: "Après `return`, la méthode continue."
    reponse: faux
    explication: "Elle s'arrête."
    phrase: "Oublier un chemin sans `return`."
---

## Définition

`return` **quitte la méthode** et peut **rendre une valeur** à l'appelant.

## Analogie

Remettre le paquet au guichet et partir.

## En Java

```java
class Sign {
    String of(int n) {
        if (n < 0) return "moins";   // sortie anticipée
        return "plus";
    }
}
```

## Pièges courants

- Oublier un chemin sans `return`.
- Écrire du code après un `return`.

## À retenir

- Une sortie tôt aplatit le code.
- Le type doit correspondre.
