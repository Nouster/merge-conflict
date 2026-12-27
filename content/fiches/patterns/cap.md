---
mot: "CAP"
titre: "Théorème CAP"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Sans partition, on peut avoir cohérence et disponibilité."
    reponse: vrai
    explication: "Le dilemme vient de la coupure."
    phrase: "Choix en partition."
  - affirmation: "Il faut toujours sacrifier la cohérence."
    reponse: faux
    explication: "Seulement en partition."
    phrase: "Le réduire à « deux sur trois » permanent."
---

## Définition

Le **CAP** : en cas de **partition réseau**, cohérence ou disponibilité.

## Analogie

Deux caisses dont le lien tombe.

## En Java

```java
class Cap { boolean partition; boolean consistentFirst; }
```

## Pièges courants

- Le réduire à « deux sur trois » permanent.
- Ignorer la latence.

## À retenir

- Choix en partition.
- Sinon les deux.
