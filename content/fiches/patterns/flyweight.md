---
mot: "FLYWEIGHT"
titre: "Flyweight"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Le poids mouche réduit la mémoire quand les objets sont très nombreux."
    reponse: vrai
    explication: "Sinon inutile."
    phrase: "État intrinsèque partagé."
  - affirmation: "Le poids mouche crée un objet neuf pour chaque usage."
    reponse: faux
    explication: "Il les réutilise."
    phrase: "Partager un état modifiable."
---

## Définition

Le **poids mouche** **partage l'état commun** d'objets très nombreux.

## Analogie

Une seule affiche photographiée mille fois.

## En Java

```java
class Glyphs {
    private final java.util.Map<Character, String> shared = new java.util.HashMap<>();
    String glyph(char c) { return shared.computeIfAbsent(c, String::valueOf); }   // partagé
}
```

## Pièges courants

- Partager un état modifiable.
- L'utiliser pour quelques objets.

## À retenir

- État intrinsèque partagé.
- État extrinsèque fourni à l'usage.
