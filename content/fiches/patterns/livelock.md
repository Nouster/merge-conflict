---
mot: "LIVELOCK"
titre: "Livelock"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Des reprises simultanées sans hasard peuvent se répéter."
    reponse: vrai
    explication: "Sans progrès."
    phrase: "Actif mais bloqué."
  - affirmation: "Un livelock laisse les threads endormis."
    reponse: faux
    explication: "Ils travaillent."
    phrase: "Céder sans hasard."
---

## Définition

Un **livelock** : des threads **actifs** qui **n'avancent pas**.

## Analogie

Deux passants qui s'écartent du même côté.

## En Java

```java
class Polite { boolean yield; /* chacun cède à l'autre, sans fin */ }
```

## Pièges courants

- Céder sans hasard.
- Le confondre avec un deadlock.

## À retenir

- Actif mais bloqué.
- Ajouter du hasard.
