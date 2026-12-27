---
mot: "BOUNDARY"
titre: "Frontière"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "La validation se fait à l'entrée du système."
    reponse: vrai
    explication: "Le cœur reste propre."
    phrase: "Traduire."
  - affirmation: "Le domaine doit lire les objets HTTP."
    reponse: faux
    explication: "Non."
    phrase: "Faire entrer des objets techniques dans le domaine."
---

## Définition

Une **frontière** **sépare deux zones** et traduit entre elles.

## Analogie

La douane.

## En Java

```java
record Request2(String raw) { }
record Domain(String clean) { }
```

## Pièges courants

- Faire entrer des objets techniques dans le domaine.
- Valider partout ou nulle part.

## À retenir

- Traduire.
- Valider.
