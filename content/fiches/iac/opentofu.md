---
mot: OPENTOFU
titre: OpenTofu
niveau: 1
voir_aussi: [TERRAFORM, HCL, PROVIDER]
docs:
  - titre: Documentation d'OpenTofu
    url: https://opentofu.org/docs/
defis:
  - affirmation: "OpenTofu utilise un langage différent de celui de Terraform."
    reponse: faux
    explication: "Même HCL, mêmes fichiers `.tf`."
    phrase: "Croire qu'il faut tout réécrire pour passer de l'un à l'autre : la migration est simple au départ."
  - affirmation: "OpenTofu est géré par la fondation Linux."
    reponse: vrai
    explication: "Sous licence libre."
    phrase: "Il lit les mêmes fichiers `.tf`, avec la commande `tofu`."
---

## Définition

**OpenTofu** est un **fork libre** de Terraform, né en 2023 quand HashiCorp a changé de licence. Il est géré par la **fondation Linux**, lit les mêmes fichiers `.tf` et s'utilise avec la commande `tofu`.

## Analogie

Une recette reprise par un autre chef, qui garde les mêmes ingrédients.

## En pratique

```bash
tofu init
tofu plan
tofu apply
```

## Pièges courants

- Croire qu'il faut tout réécrire pour passer de l'un à l'autre : la migration est simple au départ.
- Mélanger les deux outils sur le même état sans vérifier les versions.

## À retenir

- OpenTofu est un fork libre de Terraform.
- Il lit les mêmes fichiers `.tf`, avec la commande `tofu`.
