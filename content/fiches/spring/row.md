---
mot: ROW
titre: "Ligne (row)"
niveau: 1
voir_aussi: ["SELECT", "LIMIT"]
docs:
  - titre: "Spring Boot – Externalized Configuration"
    url: https://docs.spring.io/spring-boot/reference/features/external-config.html
defis:
  - affirmation: "Chaque ligne a une valeur pour chaque colonne."
    reponse: vrai
    explication: "C'est la structure d'une table relationnelle."
    phrase: "Un enregistrement"
  - affirmation: "Une colonne représente un enregistrement complet."
    reponse: faux
    explication: "C'est une ligne qui le représente."
    phrase: "Une ligne ne contient qu'une seule valeur."
---

## Définition

Une **ligne** (row) représente un enregistrement d'une table, avec une valeur pour chaque colonne.

## Analogie

Comme une fiche d'un classeur, avec une case par information.

## En pratique

```text
-- une ligne = un client
INSERT INTO client (id, nom) VALUES (1, 'Ana');
```

## Pièges courants

- Une ligne ne contient qu'une seule valeur.
- Une ligne et une colonne sont la même chose.

## À retenir

- Un enregistrement
- Une valeur par colonne
