---
mot: PATCH
titre: "Correctif"
niveau: 1
voir_aussi: [VERIFY, CLEAN, JAR]
docs:
  - titre: "semver.org – Correctif"
    url: https://semver.org/
defis:
  - affirmation: "Une correction compatible augmente le troisième chiffre."
    reponse: vrai
    explication: "Un « patch » est aussi un fichier de différences."
    phrase: "Troisième chiffre."
  - affirmation: "Un correctif peut ajouter une fonctionnalité."
    reponse: faux
    explication: "Corriger sans test laisse le bug revenir."
    phrase: "Un patch ne doit pas ajouter de fonctionnalité : c'est une version mineure."
---

## Définition

Le numéro **patch** augmente pour une correction compatible. Un « patch » est aussi un fichier de différences.

## Analogie

La rustine sur la chambre à air.

## En pratique

```bash
npm version patch
git diff > fix.patch
```

## Pièges courants

- Un patch ne doit pas ajouter de fonctionnalité : c'est une version mineure.
- Corriger sans test laisse le bug revenir.

## À retenir

- Troisième chiffre.
- Correction compatible.
