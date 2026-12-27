---
mot: "AVAILABLE"
titre: "Disponible"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Chaque neuf supplémentaire divise la panne tolérée par dix."
    reponse: vrai
    explication: "99,9 contre 99,99."
    phrase: "Objectifs chiffrés."
  - affirmation: "100 % est un objectif réaliste."
    reponse: faux
    explication: "Non."
    phrase: "La confondre avec la fiabilité."
---

## Définition

La **disponibilité** : part du temps où le service **répond**.

## Analogie

Les heures d'ouverture.

## En Java

```java
class Sla { double ratio = 0.999; }
```

## Pièges courants

- La confondre avec la fiabilité.
- Sans mesure.

## À retenir

- Objectifs chiffrés.
- Redondance.
