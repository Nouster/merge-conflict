---
mot: "PARAMETER"
titre: "Paramètre"
niveau: 2
voir_aussi: ["REPLACE", "STRANGLER", "COMMENTS"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "La valeur fournie à l'appel est l'argument."
    reponse: vrai
    explication: "Le paramètre la reçoit."
    phrase: "Déclaré contre passé."
  - affirmation: "Paramètre et argument désignent toujours la même chose au même moment."
    reponse: faux
    explication: "L'un est déclaré, l'autre passé."
    phrase: "Ajouter des paramètres sans fin."
---

## Définition

Un **paramètre** est la **variable déclarée** dans la signature d'une méthode.

## Analogie

La case vide d'un formulaire.

## En Java

```java
class Hello {
    String greet(String name) { return "Bonjour " + name; }   // name est un paramètre
}
```

## Pièges courants

- Ajouter des paramètres sans fin.
- Le modifier dans la méthode sans raison.

## À retenir

- Déclaré contre passé.
- Peu de paramètres.
