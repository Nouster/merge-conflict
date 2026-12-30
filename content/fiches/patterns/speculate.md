---
mot: "SPECULATE"
titre: "Généralité spéculative"
niveau: 2
voir_aussi: ["PARAMETER", "REPLACE", "STRANGLER"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un code pour des besoins hypothétiques complique sans servir."
    reponse: vrai
    explication: "Il faut le retirer."
    phrase: "Attendre le second cas."
  - affirmation: "Tout prévoir d'avance est toujours rentable."
    reponse: faux
    explication: "Rarement."
    phrase: "Ajouter des hooks « au cas où »."
---

## Définition

La **généralité spéculative** : coder pour un **besoin imaginé**.

## Analogie

Construire un étage de plus sans acheteur.

## En Java

```java
interface Exporter { }   // une seule implémentation : spéculatif ?
```

## Pièges courants

- Ajouter des hooks « au cas où ».
- Garder des paramètres inutilisés.

## À retenir

- Attendre le second cas.
- YAGNI.
