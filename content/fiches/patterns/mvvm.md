---
mot: "MVVM"
titre: "MVVM"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Le ViewModel ignore la vue."
    reponse: vrai
    explication: "Testable seul."
    phrase: "Liaison."
  - affirmation: "Le ViewModel manipule les widgets."
    reponse: faux
    explication: "La liaison le fait."
    phrase: "Logique dans la vue."
---

## Définition

**MVVM** lie la **vue** à un **ViewModel** par liaison de données.

## Analogie

Un tableau de bord branché.

## En Java

```java
class ViewModel { java.util.function.Consumer<String> onChange; void set(String v) { if (onChange != null) onChange.accept(v); } }
```

## Pièges courants

- Logique dans la vue.
- ViewModel qui connaît la vue.

## À retenir

- Liaison.
- Testable.
