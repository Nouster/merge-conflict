---
mot: "TENURED"
titre: "Tenured"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Les objets à longue vie finissent dans l'ancienne génération."
    reponse: vrai
    explication: "Après plusieurs collectes."
    phrase: "Collecte plus chère."
  - affirmation: "Ils restent dans Eden."
    reponse: faux
    explication: "Non."
    phrase: "Retenir inutilement."
---

## Définition

La **génération tenured** contient les objets **qui ont survécu**.

## Analogie

Le grenier.

## En Java

```java
class Old3 { static final java.util.List<Object> KEEP = new java.util.ArrayList<>(); }
```

## Pièges courants

- Retenir inutilement.
- Régler au hasard.

## À retenir

- Collecte plus chère.
- Survivants promus.
