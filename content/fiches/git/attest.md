---
mot: "ATTEST"
titre: "Attestation d'artefact"
niveau: 3
voir_aussi: [OIDC, SECRETS]
docs:
  - titre: "Documentation GitHub – Attestation d'artefact"
    url: https://docs.github.com/en/actions/concepts/security/artifact-attestations
defis:
  - affirmation: "Une attestation prouve que le code est sûr."
    reponse: faux
    explication: "Elle prouve son origine."
    phrase: "Attester sans jamais vérifier."
  - affirmation: "`attestations: write` est requis."
    reponse: vrai
    explication: "Elle prouve la provenance."
    phrase: "Elle prouve la provenance."
---

## Définition

Une **attestation** **certifie d'où vient un artefact** : dépôt, workflow, commit.

## Analogie

Le certificat d'origine d'un produit.

## En pratique

```bash
gh attestation verify app.zip --owner ada
```

## Pièges courants

- Attester sans jamais vérifier.
- Croire qu'elle garantit un code sans faille.

## À retenir

- Elle prouve la provenance.
- Elle se vérifie avec `gh`.
