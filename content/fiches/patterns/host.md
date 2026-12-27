---
mot: "HOST"
titre: "Hôte"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Une extension défaillante ne devrait pas faire tomber l'hôte."
    reponse: vrai
    explication: "Il l'isole."
    phrase: "Il définit le contrat."
  - affirmation: "L'hôte doit connaître chaque extension à la compilation."
    reponse: faux
    explication: "Non."
    phrase: "Donner tous les droits aux extensions."
---

## Définition

L'**hôte** est le programme qui **charge des extensions**.

## Analogie

Le téléphone qui accueille des applications.

## En Java

```java
interface Plugin { void start(); }
class Host { void load(Plugin p) { p.start(); } }   // hôte
```

## Pièges courants

- Donner tous les droits aux extensions.
- Casser l'interface.

## À retenir

- Il définit le contrat.
- Il isole les erreurs.
