---
mot: "IDLE"
titre: "Inactif"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Les threads au-delà du noyau disparaissent après le délai d'inactivité."
    reponse: vrai
    explication: "Par défaut."
    phrase: "`keepAliveTime`."
  - affirmation: "Un thread idle consomme un cœur en continu."
    reponse: faux
    explication: "Il attend."
    phrase: "Créer des threads jamais utilisés."
---

## Définition

Un thread **inactif** (idle) **attend du travail**.

## Analogie

Un taxi à l'arrêt.

## En Java

```java
class Pool { long keepAliveSeconds = 60;   // durée d'un thread idle avant retrait
}
```

## Pièges courants

- Créer des threads jamais utilisés.
- Un keep-alive nul partout.

## À retenir

- `keepAliveTime`.
- `allowCoreThreadTimeOut`.
