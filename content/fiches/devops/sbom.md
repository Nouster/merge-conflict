---
mot: SBOM
titre: SBOM
niveau: 2
voir_aussi: [ARTEFACT, IMAGE, DIGEST]
docs:
  - titre: CISA – Software Bill of Materials
    url: https://www.cisa.gov/sbom
defis:
  - affirmation: "Un SBOM corrige les failles des dépendances."
    reponse: faux
    explication: "Il les liste ; on corrige ensuite."
    phrase: "Un SBOM liste les composants ; il ne corrige rien."
  - affirmation: "Un SBOM permet de savoir en minutes si l'on utilise une version vulnérable."
    reponse: vrai
    explication: "Comme lors de Log4Shell."
    phrase: "Il permet de savoir en minutes si l'on utilise une version vulnérable."
---

## Définition

Un **SBOM** (Software Bill of Materials) est la **liste de tous les composants** d'un livrable : bibliothèques, versions, licences. Il dit vite si l'on est touché par une faille connue.

## Analogie

La liste des ingrédients sur un paquet de biscuits, pour les allergiques.

## En pratique

```bash
syft ghcr.io/acme/boutique:1.4.0 -o cyclonedx-json > sbom.json
grep -c '"name"' sbom.json
```

## Pièges courants

- Le produire une fois et ne jamais le mettre à jour.
- Oublier les dépendances transitives.

## À retenir

- Un SBOM liste les composants ; il ne corrige rien.
- Il permet de savoir en minutes si l'on utilise une version vulnérable.
