---
mot: "DEBT"
titre: "Dette technique"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "RENAME"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Une dette peut être prise en connaissance de cause."
    reponse: vrai
    explication: "À condition de la suivre."
    phrase: "La dette se rembourse."
  - affirmation: "La dette technique n'a aucun coût futur."
    reponse: faux
    explication: "Elle en a."
    phrase: "La nier jusqu'au blocage."
---

## Définition

La **dette technique** est le **coût futur** d'un raccourci pris aujourd'hui.

## Analogie

Un crédit : pratique tout de suite, des intérêts ensuite.

## En Java

```java
class Export {
    // TODO : format codé en dur, à extraire
    String line(String a) { return a + ";"; }
}
```

## Pièges courants

- La nier jusqu'au blocage.
- La contracter sans le noter.

## À retenir

- La dette se rembourse.
- Ses intérêts ralentissent l'équipe.
