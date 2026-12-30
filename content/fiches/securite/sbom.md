---
mot: SBOM
titre: "SBOM (inventaire logiciel)"
niveau: 3
voir_aussi: [SCA, PROVENANCE, DEPENDABOT, VENDOR]
docs:
  - titre: "CISA – Software Bill of Materials"
    url: https://www.cisa.gov/sbom
defis:
  - affirmation: "Un SBOM corrige les failles des composants."
    reponse: faux
    explication: "Il les recense seulement."
    phrase: "Un SBOM est un inventaire."
  - affirmation: "Un SBOM aide à savoir si l'on est touché par une nouvelle faille."
    reponse: vrai
    explication: "On y cherche le composant et sa version."
    phrase: "Un SBOM dit ce que contient un logiciel."
---

## Définition

Un **SBOM** (*Software Bill of Materials*) est la **liste des composants d'un logiciel** et de leurs versions. Quand une faille est publiée, on sait **tout de suite si l'on est concerné**. Formats courants : SPDX et CycloneDX.

## Analogie

La liste des ingrédients sur un emballage : utile le jour où l'un d'eux est rappelé.

## En pratique

```bash
syft monimage:1.4 -o cyclonedx-json > sbom.json   # inventaire
grype sbom:sbom.json                              # failles connues
```

## Pièges courants

- Le générer une fois et ne plus le mettre à jour.
- Oublier les dépendances transitives.

## À retenir

- Un SBOM est un inventaire.
- Un SBOM dit ce que contient un logiciel.
- Inventaire des composants et versions.
