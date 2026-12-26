---
mot: PROVISION
titre: "Provisionnement"
niveau: 2
voir_aussi: [SBOM, ARGOCD, PROGRESSIVE]
docs:
  - titre: "developer.hashicorp.com – Provisionnement"
    url: https://developer.hashicorp.com/terraform/intro
defis:
  - affirmation: "L'infrastructure se crée par du code reproductible."
    reponse: vrai
    explication: "**Provisionner**, c'est créer l'infrastructure : machines, réseaux, bases."
    phrase: "Créer les ressources."
  - affirmation: "Cliquer dans une console est reproductible."
    reponse: faux
    explication: "Détruire un état partagé par erreur coûte cher."
    phrase: "Créer à la main dans une console n'est pas reproductible."
---

## Définition

**Provisionner**, c'est créer l'infrastructure : machines, réseaux, bases.

## Analogie

Construire les murs avant d'emménager.

## En pratique

```hcl
resource "aws_s3_bucket" "logs" {
  bucket = "acme-logs"
}
```

## Pièges courants

- Créer à la main dans une console n'est pas reproductible.
- Détruire un état partagé par erreur coûte cher.

## À retenir

- Créer les ressources.
- Par du code.
