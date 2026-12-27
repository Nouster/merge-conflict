---
mot: "SBOM"
titre: "Inventaire logiciel"
niveau: 2
voir_aussi: [CVE, ASSET]
docs:
  - titre: "Documentation GitHub – Inventaire logiciel"
    url: https://docs.github.com/en/code-security/supply-chain-security/understanding-your-software-supply-chain/exporting-a-software-bill-of-materials-for-your-repository
defis:
  - affirmation: "Un SBOM supprime les composants vulnérables."
    reponse: faux
    explication: "Il les liste seulement."
    phrase: "Le produire une fois et ne jamais le mettre à jour."
  - affirmation: "GitHub sait l'exporter."
    reponse: vrai
    explication: "Il liste les dépendances."
    phrase: "Il liste les dépendances."
---

## Définition

Un **SBOM** est l'**inventaire des composants** d'un logiciel.

## Analogie

La liste des ingrédients sur l'emballage.

## En pratique

```bash
gh api repos/ada/projet/dependency-graph/sbom
```

## Pièges courants

- Le produire une fois et ne jamais le mettre à jour.
- Croire qu'il corrige les failles.

## À retenir

- Il liste les dépendances.
- Il aide à repérer une faille.
