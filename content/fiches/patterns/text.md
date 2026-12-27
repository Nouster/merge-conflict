---
mot: "TEXT"
titre: "Texte"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "L'indentation commune est retirée."
    reponse: vrai
    explication: "Automatiquement."
    phrase: "Lisible pour SQL et JSON."
  - affirmation: "Un text block exécute le code qu'il contient."
    reponse: faux
    explication: "C'est du texte."
    phrase: "Oublier l'indentation significative."
---

## Définition

Un **text block** est une chaîne **sur plusieurs lignes**, entre `\"\"\"`.

## Analogie

Un paragraphe cité tel quel.

## En Java

```java
class Sql {
    String q = """
        SELECT *
        FROM users
        """;   // bloc de texte
}
```

## Pièges courants

- Oublier l'indentation significative.
- Y concaténer des entrées utilisateur.

## À retenir

- Lisible pour SQL et JSON.
- Depuis Java 15.
