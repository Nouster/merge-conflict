---
mot: SPECS
titre: Specs
niveau: 1
voir_aussi: []
docs:
- titre: docs.spring.io
  url: https://docs.spring.io/spring-data/jpa/reference/jpa/specifications.html
defis:
- affirmation: Critères réutilisables.
  reponse: vrai
  explication: Les Specifications sont des critères de requête réutilisables qu'on combine..
  phrase: Critères réutilisables.
- affirmation: 'Bonne idée : écrire une méthode de dépôt par combinaison.'
  reponse: faux
  explication: Composer les critères.
  phrase: 'Écrire une méthode de dépôt par combinaison : composer les critères.'
---

## Définition

Les **Specifications** sont des critères de requête réutilisables qu'on combine.

## Analogie

Des filtres qu'on empile dans un moteur de recherche.

## En Java

```java
repo.findAll(byName("a").and(isActive())); // critères combinés
```

## Pièges courants

- Écrire une méthode de dépôt par combinaison : composer les critères.
- Charger tout puis filtrer en Java : le filtre doit partir en base.

## À retenir

- Critères réutilisables.
- `and` et `or`.
