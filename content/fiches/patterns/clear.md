---
mot: "CLEAR"
titre: "Vider"
niveau: 1
voir_aussi: ["RULE", "OPEN", "YAGNI"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Après `clear`, la collection existe toujours mais sans élément."
    reponse: vrai
    explication: "Sa taille vaut zéro."
    phrase: "`clear` retire tout."
  - affirmation: "`clear` détruit l'objet collection."
    reponse: faux
    explication: "Il reste utilisable."
    phrase: "Vider une liste partagée par surprise."
---

## Définition

`clear()` **vide une collection** sans la remplacer.

## Analogie

Effacer le tableau sans le changer.

## En Java

```java
class Cart {
    java.util.List<String> items = new java.util.ArrayList<>();
    void reset() { items.clear(); }   // vide, même objet
}
```

## Pièges courants

- Vider une liste partagée par surprise.
- Appeler `clear` sur une liste non modifiable.

## À retenir

- `clear` retire tout.
- La référence reste.
