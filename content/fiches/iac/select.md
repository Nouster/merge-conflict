---
mot: SELECT
titre: terraform workspace select
niveau: 2
voir_aussi: [STATE, TERRAFORM]
docs:
  - titre: "Documentation Terraform – workspace select"
    url: https://developer.hashicorp.com/terraform/cli/commands/workspace/select
defis:
  - affirmation: "`terraform workspace select` change aussi de branche Git."
    reponse: faux
    explication: "Il change seulement d'espace de travail, donc d'état."
    phrase: "Croire que Git suit : seul l'état Terraform change."
  - affirmation: "`terraform workspace select` bascule vers l'état d'un autre espace."
    reponse: vrai
    explication: "Chaque espace a son propre état."
    phrase: "`select` change d'espace, donc d'état."
---

## Définition

**`terraform workspace select`** **change d'espace de travail**. La même configuration agit alors sur l'état de cet espace.

## Analogie

Changer de cahier en gardant le même énoncé : les réponses notées diffèrent.

## En pratique

```bash
terraform workspace list
terraform workspace select prod   # bascule
terraform workspace select -or-create test
terraform workspace show
```

## Pièges courants

- Croire que Git suit : seul l'état Terraform change.
- Lancer `apply` sans vérifier l'espace courant avec `workspace show`.

## À retenir

- `select` change d'espace, donc d'état.
- `-or-create` le crée au besoin.
