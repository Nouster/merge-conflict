---
mot: "INLINE"
titre: "Inlining"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Le JIT inline d'abord les petites méthodes chaudes."
    reponse: vrai
    explication: "Seuils."
    phrase: "Fait par le JIT."
  - affirmation: "Les petites méthodes coûtent toujours cher en Java."
    reponse: faux
    explication: "Souvent inlinées."
    phrase: "Le forcer à la main pour la vitesse."
---

## Définition

L'**inlining** remplace un appel par le **corps de la méthode**.

## Analogie

Recopier la formule là où on l'emploie.

## En Java

```java
class Sq2 { int sq(int x) { return x * x; } int f() { return sq(3); } }
```

## Pièges courants

- Le forcer à la main pour la vitesse.
- Méthodes énormes.

## À retenir

- Fait par le JIT.
- Petites méthodes.
