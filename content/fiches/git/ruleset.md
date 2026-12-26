---
mot: "RULESET"
titre: "Jeu de règles"
niveau: 2
voir_aussi: [PROTECTED, BADGE]
docs:
  - titre: "Documentation GitHub – Jeu de règles"
    url: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets
defis:
  - affirmation: "Un seul ensemble de règles peut viser une branche."
    reponse: faux
    explication: "Ils se cumulent."
    phrase: "Empiler des règles contradictoires."
  - affirmation: "Un ruleset peut viser des tags."
    reponse: vrai
    explication: "Plusieurs peuvent s'appliquer ensemble."
    phrase: "Plusieurs peuvent s'appliquer ensemble."
---

## Définition

Un **ruleset** est un **ensemble nommé de règles** appliqué à des branches ou des tags.

## Analogie

Le règlement affiché à l'entrée de certaines salles.

## En pratique

```bash
gh ruleset list
gh ruleset check main
```

## Pièges courants

- Empiler des règles contradictoires.
- Oublier qui peut les contourner.

## À retenir

- Plusieurs peuvent s'appliquer ensemble.
- La plus stricte l'emporte.
