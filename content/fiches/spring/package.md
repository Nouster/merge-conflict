---
mot: PACKAGE
titre: "Package"
niveau: 1
voir_aussi: ["SRC", "COMPILE"]
docs:
  - titre: "Spring Boot – Reference"
    url: https://docs.spring.io/spring-boot/index.html
defis:
  - affirmation: "Deux classes portant le même nom simple peuvent coexister dans des packages différents."
    reponse: vrai
    explication: "Le nom complet inclut le package, ce qui évite les collisions."
    phrase: "Le package suit la structure des dossiers"
  - affirmation: "Deux classes ne peuvent jamais porter le même nom simple, même dans des packages différents."
    reponse: faux
    explication: "Les packages permettent justement de les distinguer."
    phrase: "Placer une classe hors du package principal : Spring ne la trouve pas."
---

## Définition

Espace de noms qui regroupe des classes liées et évite les **collisions** de noms.

## Analogie

Comme les rayons d'un magasin qui séparent les produits par catégorie.

## En pratique

```text
package com.exemple.chats; // doit être la première instruction
public class Chat {
}
```

## Pièges courants

- Placer une classe hors du package principal : Spring ne la trouve pas.
- Mettre toutes les classes au même endroit : le projet devient dur à parcourir.

## À retenir

- Le package suit la structure des dossiers
- La déclaration vient en premier
