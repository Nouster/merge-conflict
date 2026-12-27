---
mot: COSIGN
titre: Cosign
niveau: 3
voir_aussi: [GITOPS, REGISTRY, CONFORMITE]
docs:
  - titre: Documentation Sigstore – Cosign
    url: https://docs.sigstore.dev/cosign/signing/overview/
defis:
  - affirmation: "Signer une image la chiffre."
    reponse: faux
    explication: "La signature prouve l'origine, le contenu reste lisible."
    phrase: "Croire qu'une signature cache le contenu : elle prouve seulement l'origine."
  - affirmation: "Cosign peut vérifier une image avant son déploiement."
    reponse: vrai
    explication: "La vérification échoue si la signature manque."
    phrase: "Signer, puis vérifier."
---

## Définition

**Cosign**, du projet **Sigstore**, **signe et vérifie** des images de conteneurs et d'autres artefacts, pour prouver **d'où ils viennent**.

## Analogie

Un sceau de cire : il dit qui a envoyé, et si on a ouvert.

## En pratique

```bash
cosign sign --key cosign.key "ghcr.io/acme/app@$DIGEST"
cosign verify --key cosign.pub "ghcr.io/acme/app@$DIGEST"
```

## Pièges courants

- Croire qu'une signature cache le contenu : elle prouve seulement l'origine.
- Signer sans jamais vérifier au déploiement : la signature ne protège alors rien.

## À retenir

- Signer, puis vérifier.
- Vérifier avant de déployer.
