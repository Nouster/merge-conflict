---
mot: "DEAD"
titre: "Code mort"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "RENAME"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Le gestionnaire de versions permet de récupérer un code supprimé."
    reponse: vrai
    explication: "Inutile de le garder."
    phrase: "On le supprime."
  - affirmation: "Le code mort améliore les performances."
    reponse: faux
    explication: "Il gêne la lecture."
    phrase: "Le commenter au lieu de le supprimer."
---

## Définition

Le **code mort** n'est **jamais exécuté** ou son résultat jamais utilisé.

## Analogie

Une porte murée dans un couloir.

## En Java

```java
class Old {
    int twice(int n) {
        if (false) { n = 0; }   // jamais exécuté
        return n * 2;
    }
}
```

## Pièges courants

- Le commenter au lieu de le supprimer.
- Le garder « au cas où ».

## À retenir

- On le supprime.
- L'historique permet de le retrouver.
