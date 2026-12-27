---
mot: AUTO
titre: "L'option -auto-approve"
niveau: 1
voir_aussi: [APPLY, PLAN, APPROBATION]
docs:
  - titre: "Terraform – Commande apply"
    url: https://developer.hashicorp.com/terraform/cli/commands/apply
defis:
  - affirmation: "`-auto-approve` vérifie le plan à ta place."
    reponse: faux
    explication: "Elle supprime seulement la question de confirmation."
    phrase: "Croire que l'option vérifie le plan : elle ne fait que supprimer la confirmation."
  - affirmation: "Avec `-auto-approve`, `apply` ne demande pas « yes »."
    reponse: vrai
    explication: "Les changements sont appliqués directement."
    phrase: "Elle applique sans confirmation."
---

## Définition

L'option **-auto-approve** applique les changements **sans demander de confirmation**. Elle sert surtout dans les pipelines.

## Analogie

Cocher « ne plus me demander » avant de vider la corbeille.

## En pratique

```bash
terraform apply -auto-approve # aucune question
```

## Pièges courants

- Croire que l'option vérifie le plan : elle ne fait que supprimer la confirmation.
- L'utiliser par habitude sur la production.

## À retenir

- Elle applique sans confirmation.
- À réserver à l'automatisation maîtrisée.
