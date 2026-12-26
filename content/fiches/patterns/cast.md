---
mot: "CAST"
titre: "Conversion"
niveau: 1
voir_aussi: ["ENUM", "SCOPE", "VOID"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un cast incorrect lève `ClassCastException`."
    reponse: vrai
    explication: "À l'exécution."
    phrase: "`instanceof` vérifie avant."
  - affirmation: "Un cast ne peut jamais échouer."
    reponse: faux
    explication: "Il peut."
    phrase: "Convertir sans vérifier et lever `ClassCastException`."
---

## Définition

Une **conversion** (cast) **force le type** d'une référence ou d'une valeur.

## Analogie

Lire une étiquette en prenant le risque qu'elle soit fausse.

## En Java

```java
class Cast {
    int length(Object o) { return o instanceof String s ? s.length() : 0; }   // conversion sûre
}
```

## Pièges courants

- Convertir sans vérifier et lever `ClassCastException`.
- Multiplier les conversions au lieu du polymorphisme.

## À retenir

- `instanceof` vérifie avant.
- Le filtrage de motif évite le cast explicite.
