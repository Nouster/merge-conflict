---
mot: "DATACLASS"
titre: "Data class"
niveau: 3
voir_aussi: ["KATA", "SEAM", "HARDCODE"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "La logique qui manipule ces données devrait souvent y vivre."
    reponse: vrai
    explication: "Elle évite la duplication."
    phrase: "Rapprocher le comportement."
  - affirmation: "Tout objet de transport est un défaut."
    reponse: faux
    explication: "Un DTO est légitime."
    phrase: "Ajouter des getters et setters partout."
---

## Définition

La **data class** : **des données sans comportement**, logique ailleurs.

## Analogie

Une fiche qu'on remplit mais qui ne fait rien.

## En Java

```java
class User {
    String name;
    String getName() { return name; }
    void setName(String n) { name = n; }
}
```

## Pièges courants

- Ajouter des getters et setters partout.
- Traiter tout record comme un défaut.

## À retenir

- Rapprocher le comportement.
- Encapsuler.
