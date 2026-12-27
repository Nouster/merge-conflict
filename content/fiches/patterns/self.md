---
mot: "SELF"
titre: "self"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Renvoyer l'objet courant permet de chaîner les appels."
    reponse: vrai
    explication: "API fluide."
    phrase: "L'objet courant."
  - affirmation: "`this` désigne la classe mère."
    reponse: faux
    explication: "L'instance courante."
    phrase: "Publier `this` depuis un constructeur."
---

## Définition

`self` désigne **l'objet courant** dans des langages comme Python ; Java dit `this`.

## Analogie

Dire « moi ».

## En Java

```java
class Me {
    Me chain() { return this; }   // l'objet courant
}
```

## Pièges courants

- Publier `this` depuis un constructeur.
- Le confondre avec la classe.

## À retenir

- L'objet courant.
- Permet le chaînage.
