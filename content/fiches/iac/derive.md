---
mot: DERIVE
titre: Dérive
niveau: 3
voir_aussi: [PLAN, STATE, IDEMPOTENCE, CONVERGENCE]
docs:
  - titre: Terraform – La commande plan (mode refresh-only)
    url: https://developer.hashicorp.com/terraform/cli/commands/plan
defis:
  - affirmation: "La dérive disparaît d'elle-même avec le temps."
    reponse: faux
    explication: "Elle s'accumule tant qu'on ne rejoue pas le code."
    phrase: "Ne jamais rejouer le code : la dérive s'accumule jusqu'au jour où un `apply` efface un réglage de secours."
  - affirmation: "`terraform plan` peut révéler une dérive."
    reponse: vrai
    explication: "Il compare le code, l'état et la réalité."
    phrase: "`plan` et `--check --diff` la révèlent."
---

## Définition

La **dérive** (drift) est l'**écart** qui apparaît quand quelqu'un modifie une machine ou une ressource **à la main** : le code décrit une chose, la réalité en est une autre. On la détecte avec `terraform plan` ou `ansible-playbook --check --diff`, et on la corrige en rejouant le code.

## Analogie

Un jardin qu'on laisse pousser : chaque petite coupe à la main éloigne un peu plus du plan d'origine.

## En pratique

```bash
terraform plan -refresh-only
# ~ instance_type: "t3.micro" -> "t3.large"   (modifié hors Terraform)
terraform apply
```

## Pièges courants

- Corriger à la main « juste cette fois » : c'est ainsi que la dérive commence.
- Ne jamais rejouer le code : la dérive s'accumule jusqu'au jour où un `apply` efface un réglage de secours.

## À retenir

- Réalité différente du code : quelqu'un a modifié à la main.
- `plan` et `--check --diff` la révèlent.
- La parade : tout passer par le code, et le rejouer régulièrement.
