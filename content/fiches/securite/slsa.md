---
mot: SLSA
titre: SLSA
niveau: 3
voir_aussi: [PROVENANCE, SIGSTORE, LOCKFILE]
docs:
  - titre: SLSA – Spécification
    url: https://slsa.dev/
defis:
  - affirmation: "SLSA est un outil à installer."
    reponse: faux
    explication: "C'est un cadre de niveaux à atteindre."
    phrase: "SLSA est un cadre de niveaux, pas un outil."
  - affirmation: "Les niveaux SLSA montent avec la difficulté de falsifier un build."
    reponse: vrai
    explication: "Build isolé, provenance signée."
    phrase: "Les niveaux montent avec la difficulté de falsifier un build."
---

## Définition

**SLSA** (Supply-chain Levels for Software Artifacts, prononcé « salsa ») est un **cadre** qui décrit des **niveaux** de sécurité pour la fabrication logicielle : provenance générée, puis signée par une plateforme de build, puis build isolé et difficile à falsifier. Il dit quoi atteindre, pas quel outil utiliser.

## Analogie

Les étoiles d'un hôtel : un barème de critères, pas une marque.

## En pratique

```yaml
# GitHub Actions : générer une attestation de provenance pour un artefact
permissions:
  id-token: write
  attestations: write
steps:
  - uses: actions/attest-build-provenance@v2
    with:
      subject-path: dist/appli.tar.gz
```

## Pièges courants

- Croire qu'un seul outil rend « conforme SLSA ».
- Produire une provenance sans jamais la vérifier à l'installation.

## À retenir

- SLSA est un cadre de niveaux, pas un outil.
- Les niveaux montent avec la difficulté de falsifier un build.
