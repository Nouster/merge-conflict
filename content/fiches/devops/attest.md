---
mot: ATTEST
titre: "Attestation"
niveau: 2
voir_aussi: [LEADTIME, SONARQUBE, DORA]
docs:
  - titre: "GitHub Docs – Attestation"
    url: https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/use-artifact-attestations
defis:
  - affirmation: "Une attestation de provenance dit comment un artefact fut construit."
    reponse: vrai
    explication: "Une **attestation** est une déclaration signée sur un artefact, par exemple sa provenance."
    phrase: "Preuve signée."
  - affirmation: "Un artefact signé est forcément sans faille."
    reponse: faux
    explication: "Une attestation jamais vérifiée ne protège de rien."
    phrase: "Signer ne prouve pas que le code est sûr : seulement d'où il vient."
---

## Définition

Une **attestation** est une déclaration signée sur un artefact, par exemple sa provenance.

## Analogie

Le certificat d'origine d'un produit.

## En pratique

```yaml
- uses: actions/attest-build-provenance@v2
  with:
    subject-path: target/app.jar
```

## Pièges courants

- Signer ne prouve pas que le code est sûr : seulement d'où il vient.
- Une attestation jamais vérifiée ne protège de rien.

## À retenir

- Preuve signée.
- À vérifier avant de déployer.
