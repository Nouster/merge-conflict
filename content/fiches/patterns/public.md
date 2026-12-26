---
mot: "PUBLIC"
titre: "public"
niveau: 1
voir_aussi: ["ENUM", "SCOPE", "VOID"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Réduire la visibilité facilite les changements futurs."
    reponse: vrai
    explication: "Moins de code en dépend."
    phrase: "Le moins visible possible."
  - affirmation: "Un champ `public` modifiable est recommandé."
    reponse: faux
    explication: "Il casse l'encapsulation."
    phrase: "Tout mettre `public` par facilité."
---

## Définition

`public` rend une classe ou un membre **visible de partout**.

## Analogie

La porte d'entrée d'un magasin.

## En Java

```java
class Door {
    public void open() { }     // visible de partout
    private void lock() { }
}
```

## Pièges courants

- Tout mettre `public` par facilité.
- Exposer des champs modifiables.

## À retenir

- Le moins visible possible.
- Ce qui est public est un engagement.
