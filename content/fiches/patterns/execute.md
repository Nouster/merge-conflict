---
mot: "EXECUTE"
titre: "Exécuter"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – Command"
    url: https://refactoring.guru/fr/design-patterns/command
defis:
  - affirmation: "Une commande peut être gardée et exécutée plus tard."
    reponse: vrai
    explication: "C'est un objet."
    phrase: "Une commande, une méthode."
  - affirmation: "`execute` doit être appelée par le récepteur."
    reponse: faux
    explication: "L'invocateur l'appelle."
    phrase: "Mettre des paramètres qui obligent l'invocateur à connaître la commande."
---

## Définition

`execute` est la **méthode qui lance l'action** d'une commande.

## Analogie

Le feu vert donné à un ordre écrit.

## En Java

```java
interface Command { void execute(); }
class Save implements Command {
    public void execute() { }   // fait l'action
}
```

## Pièges courants

- Mettre des paramètres qui obligent l'invocateur à connaître la commande.
- Oublier de prévoir l'annulation quand elle est requise.

## À retenir

- Une commande, une méthode.
- `Runnable.run` joue le même rôle.
