---
mot: "VOID"
titre: "void"
niveau: 1
voir_aussi: ["ENUM", "SCOPE", "OBJECT"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Une méthode `void` peut utiliser `return;` pour sortir."
    reponse: vrai
    explication: "Sans valeur."
    phrase: "`void` : on agit, on ne rend rien."
  - affirmation: "Une méthode `void` renvoie `null`."
    reponse: faux
    explication: "Elle ne renvoie rien."
    phrase: "Vouloir affecter son résultat à une variable."
---

## Définition

`void` indique qu'une méthode **ne renvoie aucune valeur**.

## Analogie

Glisser une lettre à la poste : on agit sans attendre d'objet en retour.

## En Java

```java
class Log {
    void write(String message) { System.out.println(message); }   // rien à renvoyer
}
```

## Pièges courants

- Vouloir affecter son résultat à une variable.
- Cacher un effet de bord surprenant derrière un nom anodin.

## À retenir

- `void` : on agit, on ne rend rien.
- `return;` seul reste possible.
