---
mot: "OPENS"
titre: "opens"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Les frameworks de sérialisation ont besoin de `opens`."
    reponse: vrai
    explication: "Accès réflexif."
    phrase: "Frameworks."
  - affirmation: "`opens` rend les types visibles à la compilation."
    reponse: faux
    explication: "C'est `exports`."
    phrase: "Ouvrir tout le module."
---

## Définition

`opens` autorise la **réflexion** sur un package d'un module.

## Analogie

Montrer les coulisses à un technicien.

## En Java

```java
class Mod2 { /* module app { opens com.app.model; } */ }
```

## Pièges courants

- Ouvrir tout le module.
- Confondre avec `exports`.

## À retenir

- Frameworks.
- Réflexion seulement.
