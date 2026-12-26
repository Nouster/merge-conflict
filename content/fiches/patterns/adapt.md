---
mot: "ADAPT"
titre: "Adapter une interface"
niveau: 1
voir_aussi: ["DTO", "SERVICE", "GATEWAY"]
docs:
  - titre: "Refactoring.Guru – Adapter"
    url: https://refactoring.guru/fr/design-patterns/adapter
defis:
  - affirmation: "Envelopper un code externe évite de le modifier."
    reponse: vrai
    explication: "La traduction vit à part."
    phrase: "On adapte en enveloppant, pas en réécrivant."
  - affirmation: "Adapter impose de réécrire le code d'origine."
    reponse: faux
    explication: "On place une couche devant lui."
    phrase: "Modifier la bibliothèque externe au lieu de l'envelopper."
---

## Définition

**Adapter** une interface, c'est **traduire** les appels attendus vers ceux qu'offre un code existant, sans modifier ce code.

## Analogie

Un interprète entre deux personnes qui ne parlent pas la même langue.

## En Java

```java
interface Celsius { double celsius(); }
class Sensor { double fahrenheit() { return 212; } }
class Adapted implements Celsius {
    private final Sensor sensor = new Sensor();
    public double celsius() { return (sensor.fahrenheit() - 32) / 1.8; }   // traduction
}
```

## Pièges courants

- Modifier la bibliothèque externe au lieu de l'envelopper.
- Ajouter de la logique métier dans la traduction.

## À retenir

- On adapte en enveloppant, pas en réécrivant.
- La traduction reste sans logique métier.
