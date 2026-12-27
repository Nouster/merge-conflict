---
mot: "EXTRINSIC"
titre: "État extrinsèque"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Sortir l'état variable de l'objet le rend partageable."
    reponse: vrai
    explication: "C'est le principe."
    phrase: "Passé en paramètre."
  - affirmation: "L'état extrinsèque est stocké dans le poids mouche."
    reponse: faux
    explication: "Il est fourni."
    phrase: "Le stocker dans l'objet partagé."
---

## Définition

L'**état extrinsèque** **varie selon l'usage** et est passé au poids mouche.

## Analogie

La place d'un personnage sur la page.

## En Java

```java
interface Glyph { void draw(int x, int y); }   // x, y : extrinsèques
```

## Pièges courants

- Le stocker dans l'objet partagé.
- Le recalculer à grands frais.

## À retenir

- Passé en paramètre.
- Tenu par le client.
