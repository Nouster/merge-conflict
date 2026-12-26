---
mot: "FLAG"
titre: "Drapeau"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "RENAME"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un appel `render(true)` ne dit pas ce que fait `true`."
    reponse: vrai
    explication: "On doit ouvrir le code."
    phrase: "Un booléen cache deux comportements."
  - affirmation: "Un drapeau booléen rend les appels explicites."
    reponse: faux
    explication: "Il les obscurcit."
    phrase: "Ajouter un drapeau à chaque nouveau cas."
---

## Définition

Un **drapeau** booléen en paramètre fait **deux méthodes en une**.

## Analogie

Un interrupteur qui change tout le mode d'emploi.

## En Java

```java
class Report {
    void shortView() { }       // mieux que render(true)
    void fullView() { }
}
```

## Pièges courants

- Ajouter un drapeau à chaque nouveau cas.
- Des appels illisibles comme `render(true, false)`.

## À retenir

- Un booléen cache deux comportements.
- Deux noms clairs valent mieux.
