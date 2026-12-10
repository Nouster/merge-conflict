---
mot: PLANFILE
titre: Fichier de plan
niveau: 3
voir_aussi: [PLAN, APPLY, RELECTURE]
docs:
  - titre: Documentation de Terraform – terraform plan -out
    url: https://developer.hashicorp.com/terraform/cli/commands/plan#out-filename
defis:
  - affirmation: "Appliquer un fichier de plan recalcule les changements."
    reponse: faux
    explication: "Il applique exactement ce qui est figé."
    phrase: "Relire un plan puis lancer un `apply` qui recalcule : ce n'est plus le même."
  - affirmation: "Un fichier de plan devient invalide si l'état a changé entre-temps."
    reponse: vrai
    explication: "Terraform refuse."
    phrase: "Il est refusé si l'état a changé."
---

## Définition

Un **fichier de plan** (`plan -out=tfplan`) **fige** les changements prévus. `apply tfplan` applique **exactement** ce qui a été relu, sans rien recalculer. Si l'état a changé entre-temps, Terraform refuse le fichier.

## Analogie

Un devis signé : l'artisan fait ce qui est écrit, pas plus.

## En pratique

```bash
terraform plan -out=tfplan
terraform show tfplan
terraform apply tfplan
```

## Pièges courants

- Relire un plan puis lancer un `apply` qui recalcule : ce n'est plus le même.
- Garder le fichier de plan dans un artefact public : il contient des valeurs sensibles.

## À retenir

- Un fichier de plan fige les changements relus.
- Il est refusé si l'état a changé.
