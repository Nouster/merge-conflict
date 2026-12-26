---
mot: "MAP"
titre: "Map"
niveau: 1
voir_aussi: ["PATTERN", "ACTOR", "GOF"]
docs:
  - titre: "OMG – Spécification UML"
    url: https://www.omg.org/spec/UML/
defis:
  - affirmation: "`put` sur une clé existante remplace la valeur."
    reponse: vrai
    explication: "Pas de doublon de clé."
    phrase: "Les clés sont uniques."
  - affirmation: "Une map accepte deux fois la même clé."
    reponse: faux
    explication: "La seconde remplace la première."
    phrase: "Modifier une clé après insertion."
---

## Définition

Une **map** associe des **clés uniques** à des **valeurs**.

## Analogie

Un annuaire : un nom, un numéro.

## En Java

```java
class Ages {
    java.util.Map<String, Integer> ages = new java.util.HashMap<>();
    void demo() { ages.put("Ana", 30); }   // clé → valeur
}
```

## Pièges courants

- Modifier une clé après insertion.
- Supposer qu'une clé existe.

## À retenir

- Les clés sont uniques.
- `getOrDefault` évite les `null`.
