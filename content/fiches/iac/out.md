---
mot: OUT
titre: "Option -out"
niveau: 2
voir_aussi: [PLAN, APPLY]
docs:
  - titre: "Terraform – commande plan"
    url: https://developer.hashicorp.com/terraform/cli/commands/plan
defis:
  - affirmation: "Appliquer un plan enregistré redemande une confirmation."
    reponse: faux
    explication: "Il s'applique directement."
    phrase: "Committer le fichier de plan, qui peut contenir des secrets."
  - affirmation: "`-out` permet d'appliquer exactement le plan relu."
    reponse: vrai
    explication: "Le fichier fige les actions."
    phrase: "Enregistre le plan."
---

## Définition

**`-out`** **enregistre le plan** dans un fichier, que `apply` exécutera tel quel.

## Analogie

Un devis signé : on réalise ce qui est écrit, pas une nouvelle estimation.

## En pratique

```bash
terraform plan -out=tfplan   # fige le plan
terraform apply tfplan
```

## Pièges courants

- Committer le fichier de plan, qui peut contenir des secrets.
- Appliquer un plan périmé : Terraform le refuse si l'état a changé.

## À retenir

- Enregistre le plan.
- `apply` l'exécute sans redemander.
