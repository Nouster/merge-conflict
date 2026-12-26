---
mot: "MESH"
titre: "Maillage"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Le mesh peut chiffrer le trafic sans modifier les services."
    reponse: vrai
    explication: "Par les sidecars."
    phrase: "Chiffrement, reprises."
  - affirmation: "Un mesh exige de réécrire chaque service."
    reponse: faux
    explication: "Non."
    phrase: "L'ajouter pour deux services."
---

## Définition

Un **service mesh** gère le **trafic entre services** par des proxys.

## Analogie

Un réseau de routiers dédiés.

## En Java

```java
interface Sidecar { String forward(String request); }   // proxy à côté du service
```

## Pièges courants

- L'ajouter pour deux services.
- Oublier son coût.

## À retenir

- Chiffrement, reprises.
- Hors du code métier.
