---
mot: "CONTROL"
titre: "Contrôle"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Avec l'inversion de contrôle, le framework décide quand appeler votre code."
    reponse: vrai
    explication: "Vous le lui confiez."
    phrase: "Vous fournissez, il orchestre."
  - affirmation: "Votre code garde toujours la main sur le déroulé."
    reponse: faux
    explication: "Le framework la prend."
    phrase: "Croire qu'elle ne sert qu'à Spring."
---

## Définition

L'**inversion de contrôle** : le **framework appelle** votre code.

## Analogie

Au théâtre, le metteur en scène vous fait entrer.

## En Java

```java
class Framework {
    void run(Runnable yourCode) { yourCode.run(); }   // c'est lui qui appelle
}
```

## Pièges courants

- Croire qu'elle ne sert qu'à Spring.
- Perdre le fil d'exécution sans le savoir.

## À retenir

- Vous fournissez, il orchestre.
- L'injection en est une forme.
