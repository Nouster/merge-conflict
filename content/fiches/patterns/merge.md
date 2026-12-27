---
mot: "MERGE"
titre: "Fusionner"
niveau: 2
voir_aussi: ["PARAMETER", "REPLACE", "STRANGLER"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "`merge` applique la fonction si la clé existe."
    reponse: vrai
    explication: "Sinon il insère."
    phrase: "`Map.merge` cumule."
  - affirmation: "`merge` écrase toujours l'ancienne valeur."
    reponse: faux
    explication: "La fonction la combine."
    phrase: "Oublier la fonction de fusion."
---

## Définition

**Fusionner** combine **deux valeurs** ou deux historiques en un.

## Analogie

Réunir deux listes de courses.

## En Java

```java
class Count {
    java.util.Map<String, Integer> words = new java.util.HashMap<>();
    void add(String w) { words.merge(w, 1, Integer::sum); }   // fusion
}
```

## Pièges courants

- Oublier la fonction de fusion.
- Fusionner sans gérer les conflits.

## À retenir

- `Map.merge` cumule.
- Il faut une règle de combinaison.
