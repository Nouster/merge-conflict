---
mot: SIGN
titre: "Signature"
niveau: 3
voir_aussi: [SYNC, CVE, OUTPUTS]
docs:
  - titre: "docs.sigstore.dev – Signature"
    url: https://docs.sigstore.dev/cosign/signing/overview/
defis:
  - affirmation: "Une signature se vérifie à l'arrivée."
    reponse: vrai
    explication: "**Signer** un artefact prouve qui l'a produit et qu'il n'a pas changé."
    phrase: "Prouve l'origine."
  - affirmation: "Signer suffit, sans jamais vérifier."
    reponse: faux
    explication: "Une clé privée exposée rend les signatures sans valeur."
    phrase: "Signer sans vérifier à l'arrivée ne protège pas."
---

## Définition

**Signer** un artefact prouve qui l'a produit et qu'il n'a pas changé.

## Analogie

Le cachet sur une lettre.

## En pratique

```bash
cosign sign ghcr.io/acme/app@sha256:4f5c
```

## Pièges courants

- Signer sans vérifier à l'arrivée ne protège pas.
- Une clé privée exposée rend les signatures sans valeur.

## À retenir

- Prouve l'origine.
- À vérifier.
