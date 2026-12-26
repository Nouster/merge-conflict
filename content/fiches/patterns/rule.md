---
mot: "RULE"
titre: "Règle métier"
niveau: 1
voir_aussi: ["OPEN", "YAGNI", "CONCERN"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Une règle isolée se teste sans lancer toute l'application."
    reponse: vrai
    explication: "Il suffit d'appeler son objet."
    phrase: "Une règle métier vit à un seul endroit."
  - affirmation: "Recopier une règle dans chaque écran la garde cohérente."
    reponse: faux
    explication: "Les copies finissent par diverger."
    phrase: "La recopier dans chaque écran, qui finit par appliquer sa propre version."
---

## Définition

Une **règle métier** est une consigne du domaine que le programme doit faire respecter. La placer à un **seul endroit** évite qu'elle diverge.

## Analogie

Le règlement d'un jeu de société : écrit une fois, appliqué par tous.

## En Java

```java
interface Rule { boolean allows(int total); }
class Orders {
    Rule minimum = total -> total >= 10;   // la règle a son nom
}
```

## Pièges courants

- La recopier dans chaque écran, qui finit par appliquer sa propre version.
- La mélanger au code d'affichage.

## À retenir

- Une règle métier vit à un seul endroit.
- Une règle nommée se teste seule.
