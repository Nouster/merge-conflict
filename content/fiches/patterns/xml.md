---
mot: "XML"
titre: "XML"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un parseur XML doit désactiver les entités externes."
    reponse: vrai
    explication: "Contre XXE."
    phrase: "Balises fermées."
  - affirmation: "Le XML tolère les balises non fermées."
    reponse: faux
    explication: "Non."
    phrase: "Construire avec des concaténations."
---

## Définition

**XML** est un format **texte à balises** pour des données structurées.

## Analogie

Des boîtes imbriquées étiquetées.

## En Java

```java
class Xml {
    String doc = "<user id=\"1\"/>";   // élément et attribut
}
```

## Pièges courants

- Construire avec des concaténations.
- Oublier les entités externes (XXE).

## À retenir

- Balises fermées.
- Un parseur.
