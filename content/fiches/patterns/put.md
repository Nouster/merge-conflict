---
mot: "PUT"
titre: "put"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "`put` renvoie l'ancienne valeur, ou `null`."
    reponse: vrai
    explication: "On peut s'en servir."
    phrase: "`put` remplace."
  - affirmation: "`put` lève une exception si la clé existe."
    reponse: faux
    explication: "Il remplace."
    phrase: "Croire que `put` refuse une clé existante."
---

## Définition

`put` **associe une valeur à une clé** dans une `Map`.

## Analogie

Ranger un dossier sous son étiquette.

## En Java

```java
class Scores {
    java.util.Map<String, Integer> scores = new java.util.HashMap<>();
    void set() { scores.put("ana", 12); }   // écrase l'ancienne valeur
}
```

## Pièges courants

- Croire que `put` refuse une clé existante.
- Utiliser une clé modifiable.

## À retenir

- `put` remplace.
- `putIfAbsent` n'écrase pas.
