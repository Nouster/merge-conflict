---
mot: "CARRIER"
titre: "Porteur"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un thread virtuel bloqué libère son porteur."
    reponse: vrai
    explication: "En général."
    phrase: "Peu de porteurs."
  - affirmation: "Chaque thread virtuel a son porteur fixe."
    reponse: faux
    explication: "Il peut changer."
    phrase: "Le bloquer par épinglage."
---

## Définition

Le **thread porteur** **exécute** un thread virtuel.

## Analogie

Le bus qui transporte des passagers.

## En Java

```java
class Carrier {
    // un thread virtuel est monté sur un porteur, puis démonté quand il bloque
    Runnable task = () -> { };
}
```

## Pièges courants

- Le bloquer par épinglage.
- Créer un pool de virtuels.

## À retenir

- Peu de porteurs.
- Beaucoup de virtuels.
