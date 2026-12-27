---
mot: "SNAPSHOT"
titre: "Instantané"
niveau: 3
voir_aussi: ["THROTTLE", "TOKEN", "GRAMMAR"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "On recharge l'instantané puis les événements suivants."
    reponse: vrai
    explication: "Plus rapide."
    phrase: "Dérivé."
  - affirmation: "L'instantané remplace les événements."
    reponse: faux
    explication: "Ils restent."
    phrase: "Le prendre pour la vérité."
---

## Définition

Un **instantané** photographie l'état pour **ne pas tout rejouer**.

## Analogie

Une photo à un instant.

## En Java

```java
record Snapshot(long version, int total) { }
```

## Pièges courants

- Le prendre pour la vérité.
- En prendre sans cesse.

## À retenir

- Dérivé.
- Versionné.
