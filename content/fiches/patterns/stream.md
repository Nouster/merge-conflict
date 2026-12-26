---
mot: "STREAM"
titre: "Stream"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Sans opération terminale, rien ne s'exécute."
    reponse: vrai
    explication: "C'est la paresse."
    phrase: "Paresseux jusqu'à l'opération finale."
  - affirmation: "Un stream stocke ses éléments comme une liste."
    reponse: faux
    explication: "Il les fait passer."
    phrase: "Réutiliser un flux consommé."
---

## Définition

Un **stream** Java est une **suite d'éléments** transformée par des opérations paresseuses.

## Analogie

Un tapis roulant qui avance quand on tire au bout.

## En Java

```java
class Names {
    java.util.List<String> clean(java.util.List<String> in) {
        return in.stream().map(String::trim).toList();   // flux
    }
}
```

## Pièges courants

- Réutiliser un flux consommé.
- Faire des effets de bord dans `map`.

## À retenir

- Paresseux jusqu'à l'opération finale.
- Non réutilisable.
