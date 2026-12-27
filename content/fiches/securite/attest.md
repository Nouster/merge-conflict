---
mot: ATTEST
titre: "Attestation"
niveau: 3
voir_aussi: [PROVENANCE, SIGSTORE, SLSA, SIGNATURE]
docs:
  - titre: "SLSA – Provenance"
    url: https://slsa.dev/spec/v1.0/provenance
defis:
  - affirmation: "Une attestation garantit que le code ne contient aucune faille."
    reponse: faux
    explication: "Elle affirme un fait, comme l'origine de la construction."
    phrase: "Une attestation prouve un fait précis, pas l'absence de failles."
  - affirmation: "Une attestation est une déclaration signée sur un artefact."
    reponse: vrai
    explication: "On vérifie sa signature avant de s'y fier."
    phrase: "Attester, c'est déclarer et signer."
---

## Définition

Une **attestation** est une **déclaration signée** à propos d'un artefact ou d'un appareil : « construit par ce workflow, à partir de ce commit ». Celui qui la vérifie peut **décider s'il accepte** l'artefact.

## Analogie

Un certificat d'origine tamponné : il dit d'où vient le produit, pas qu'il est parfait.

## En pratique

```bash
gh attestation verify app.tar.gz --owner mon-orga   # d'où vient ce fichier ?
```

## Pièges courants

- Produire des attestations que personne ne vérifie.
- Vérifier la signature sans contrôler qui a signé.

## À retenir

- Une attestation prouve un fait précis, pas l'absence de failles.
- Attester, c'est déclarer et signer.
- Déclaration signée et vérifiable.
