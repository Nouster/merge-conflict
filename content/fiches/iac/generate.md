---
mot: GENERATE
titre: Bloc generate
niveau: 3
voir_aussi: [OVERLAY, SCOPE]
docs:
  - titre: "Terragrunt – Bloc generate"
    url: https://terragrunt.gruntwork.io/docs/reference/hcl/blocks/#generate
defis:
  - affirmation: "Le bloc `generate` fait partie du langage Terraform."
    reponse: faux
    explication: "Il appartient à Terragrunt."
    phrase: "`generate` est propre à Terragrunt."
  - affirmation: "`generate` écrit un fichier avant que Terraform s'exécute."
    reponse: vrai
    explication: "Le fichier est créé dans le dossier de travail du module."
    phrase: "Il fabrique un `.tf` à la volée."
---

## Définition

**generate** est un bloc de Terragrunt qui **écrit un fichier** (souvent le provider) dans le module avant de lancer Terraform.

## Analogie

Un tampon qui ajoute la même en-tête à chaque courrier avant envoi.

## En pratique

```hcl
generate "provider" {
  path      = "provider.tf"
  if_exists = "overwrite_terragrunt"
  contents  = "provider \"aws\" {}"
}
```

## Pièges courants

- Modifier à la main le fichier généré : il sera réécrit.
- Écraser un fichier existant sans régler `if_exists`.

## À retenir

- `generate` est propre à Terragrunt.
- Il fabrique un `.tf` à la volée.
