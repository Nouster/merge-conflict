---
mot: "ADAPTEE"
titre: "Adapté"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "L'adaptateur traduit les appels vers l'adapté."
    reponse: vrai
    explication: "Qui ne change pas."
    phrase: "Interface incompatible."
  - affirmation: "L'adapté est l'interface attendue."
    reponse: faux
    explication: "C'est la cible."
    phrase: "Modifier l'adapté."
---

## Définition

L'**adapté** est la **classe existante** que l'adaptateur enveloppe.

## Analogie

La prise étrangère derrière l'adaptateur.

## En Java

```java
class Legacy { String xml() { return "<a/>"; } }      // adapté
class Adapter { Legacy legacy = new Legacy(); }
```

## Pièges courants

- Modifier l'adapté.
- Le confondre avec la cible.

## À retenir

- Interface incompatible.
- Il reste intact.
