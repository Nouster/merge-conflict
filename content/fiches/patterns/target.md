---
mot: "TARGET"
titre: "Interface cible"
niveau: 1
voir_aussi: ["WRAP", "LAYER", "STACK"]
docs:
  - titre: "Refactoring.Guru – Adapter"
    url: https://refactoring.guru/fr/design-patterns/adapter
defis:
  - affirmation: "Le client de l'adaptateur ne voit que l'interface cible."
    reponse: vrai
    explication: "L'ancien code reste caché."
    phrase: "La cible appartient à votre code."
  - affirmation: "La cible désigne le code ancien qu'on enveloppe."
    reponse: faux
    explication: "Celui-ci est l'adapté."
    phrase: "Croire que la cible est l'ancien code à envelopper."
---

## Définition

Dans l'adaptateur, la **cible** est l'**interface attendue par le client**. L'adaptateur l'implémente.

## Analogie

La forme de la prise murale que votre chargeur doit respecter.

## En Java

```java
interface Printer { void print(String text); }   // la cible
class OldPrinter { void write(String s) { } }
class Adapter implements Printer {
    private final OldPrinter old = new OldPrinter();
    public void print(String text) { old.write(text); }
}
```

## Pièges courants

- Croire que la cible est l'ancien code à envelopper.
- Calquer la cible sur la bibliothèque externe.

## À retenir

- La cible appartient à votre code.
- Le client ne connaît qu'elle.
