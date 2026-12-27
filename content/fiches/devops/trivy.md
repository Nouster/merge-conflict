---
mot: TRIVY
titre: "Trivy"
niveau: 2
voir_aussi: [SBOM, ATTEST, PROVISION]
docs:
  - titre: "trivy.dev – Trivy"
    url: https://trivy.dev/latest/docs/
defis:
  - affirmation: "Trivy analyse aussi des fichiers de configuration."
    reponse: vrai
    explication: "**Trivy** cherche failles, secrets et mauvaises configurations dans images et dépôts."
    phrase: "Scanner open source."
  - affirmation: "Trivy corrige seul les failles trouvées."
    reponse: faux
    explication: "Sa base de failles doit être à jour."
    phrase: "Trouver n'est pas corriger : il faut traiter les résultats."
---

## Définition

**Trivy** cherche failles, secrets et mauvaises configurations dans images et dépôts.

## Analogie

Un détecteur multifonction.

## En pratique

```bash
trivy fs --scanners vuln,secret .
```

## Pièges courants

- Trouver n'est pas corriger : il faut traiter les résultats.
- Sa base de failles doit être à jour.

## À retenir

- Scanner open source.
- Images et fichiers.
