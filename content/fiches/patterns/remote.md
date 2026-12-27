---
mot: "REMOTE"
titre: "Distant"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un appel distant peut échouer ou traîner."
    reponse: vrai
    explication: "À gérer."
    phrase: "Même interface."
  - affirmation: "Un proxy distant est aussi rapide qu'un local."
    reponse: faux
    explication: "Il y a le réseau."
    phrase: "Le faire passer pour local."
---

## Définition

Un **proxy distant** représente un objet **situé ailleurs**.

## Analogie

Une télécommande pour un appareil dans la pièce voisine.

## En Java

```java
interface Stock { int count(); }
class RemoteStock implements Stock { public int count() { return 0; } }   // appellerait le réseau
```

## Pièges courants

- Le faire passer pour local.
- Ignorer les erreurs réseau.

## À retenir

- Même interface.
- Le réseau peut échouer.
