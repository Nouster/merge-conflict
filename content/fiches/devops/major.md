---
mot: MAJOR
titre: "Version majeure"
niveau: 1
voir_aussi: [COMPILER, MINIFY, PACKAGE]
docs:
  - titre: "semver.org – Version majeure"
    url: https://semver.org/
defis:
  - affirmation: "Un changement incompatible augmente la majeure."
    reponse: vrai
    explication: "Les utilisateurs doivent alors adapter leur code."
    phrase: "Premier chiffre."
  - affirmation: "Beaucoup de nouveautés compatibles imposent une nouvelle majeure."
    reponse: faux
    explication: "Monter de majeure sans lire les notes casse le build."
    phrase: "Un grand lot de nouveautés ne suffit pas : seul un changement incompatible l'impose."
---

## Définition

Le numéro **majeur** augmente quand la compatibilité est rompue. Les utilisateurs doivent alors adapter leur code.

## Analogie

Un nouveau format de prise : les anciens appareils ne rentrent plus.

## En pratique

```text
2.9.4 devient 3.0.0
```

## Pièges courants

- Un grand lot de nouveautés ne suffit pas : seul un changement incompatible l'impose.
- Monter de majeure sans lire les notes casse le build.

## À retenir

- Premier chiffre.
- Changement incompatible.
