---
mot: REFRESH
titre: "terraform refresh"
niveau: 2
voir_aussi: [STATE, PLAN]
docs:
  - titre: "Terraform – commande refresh"
    url: https://developer.hashicorp.com/terraform/cli/commands/refresh
defis:
  - affirmation: "`terraform refresh` modifie l'infrastructure pour qu'elle suive le code."
    reponse: faux
    explication: "Il ne change que l'état, jamais les objets réels."
    phrase: "Utiliser `terraform refresh` seul : il écrit sans demander."
  - affirmation: "`terraform plan` relit par défaut les objets réels avant de comparer."
    reponse: vrai
    explication: "On peut le désactiver avec `-refresh=false`."
    phrase: "Préférer `-refresh-only`."
---

## Définition

Le **refresh** consiste à **relire les objets réels** pour mettre l'état à jour. Ainsi Terraform raisonne sur ce qui existe vraiment.

## Analogie

Refaire l'inventaire d'un stock avant de passer commande : on compte, on ne déplace rien.

## En pratique

```bash
# écrit dans l'état ce qui existe réellement, après confirmation
terraform apply -refresh-only
```

## Pièges courants

- Utiliser `terraform refresh` seul : il écrit sans demander.
- Penser qu'il ajoute les ressources créées à la main : il ne suit que celles de l'état.

## À retenir

- Il met à jour l'état, pas le cloud.
- Préférer `-refresh-only`.
