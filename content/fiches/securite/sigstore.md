---
mot: SIGSTORE
titre: Sigstore
niveau: 3
voir_aussi: [PROVENANCE, SLSA, ROTATION]
docs:
  - titre: Sigstore – Documentation
    url: https://docs.sigstore.dev/
defis:
  - affirmation: "Sigstore oblige à garder une clé privée pendant des années."
    reponse: faux
    explication: "Il signe avec des clés éphémères."
    phrase: "Sigstore signe avec des clés éphémères liées à une identité."
  - affirmation: "Chaque signature Sigstore est inscrite dans un journal public."
    reponse: vrai
    explication: "On peut l'auditer."
    phrase: "Chaque signature est inscrite dans un journal public."
---

## Définition

**Sigstore** est un projet ouvert pour **signer** des artefacts (images, paquets, binaires) **sans gérer de clé à long terme** : la clé est éphémère et liée à une identité (compte CI, adresse e-mail). Chaque signature est inscrite dans un **journal public** (Rekor). Cosign est son outil le plus connu.

## Analogie

Un notaire qui tamponne et inscrit chaque acte dans un registre public consultable.

## En pratique

```bash
cosign sign ghcr.io/exemple/appli@sha256:4f1c9a…
cosign verify ghcr.io/exemple/appli@sha256:4f1c9a… \
  --certificate-identity-regexp "github.com/exemple" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

## Pièges courants

- Vérifier une signature sans préciser l'identité attendue : n'importe quel signataire passe.
- Signer une étiquette mobile (`:latest`) au lieu d'une empreinte.

## À retenir

- Sigstore signe avec des clés éphémères liées à une identité.
- Chaque signature est inscrite dans un journal public.
