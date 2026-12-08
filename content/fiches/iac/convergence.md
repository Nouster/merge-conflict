---
mot: CONVERGENCE
titre: Convergence
niveau: 3
voir_aussi: [DECLARATIF, IDEMPOTENCE, DERIVE]
docs:
  - titre: Terraform – Introduction
    url: https://developer.hashicorp.com/terraform/intro
defis:
  - affirmation: "Une fois convergée, une infrastructure ne peut plus dériver."
    reponse: faux
    explication: "Sans rejouer le code, la dérive revient."
    phrase: "Croire qu'un état convergé le reste : sans rejouer le code, la dérive revient."
  - affirmation: "Un `plan` qui affiche « No changes » indique que la réalité correspond au code."
    reponse: vrai
    explication: "C'est le signe que l'infrastructure a convergé."
    phrase: "Un plan « No changes » : convergé."
---

## Définition

La **convergence** consiste à rapprocher, passage après passage, l'**infrastructure réelle** de l'**état décrit** dans le code. Une fois atteinte, rejouer l'outil ne change plus rien : le code et la réalité coïncident.

## Analogie

Un GPS qui recalcule l'itinéraire : à chaque détour il te ramène vers la destination, jusqu'à l'arrivée.

## En pratique

```bash
terraform apply
terraform plan
# No changes. Your infrastructure matches the configuration.
```

## Pièges courants

- Croire qu'un seul passage suffit toujours : certains changements en demandent deux, une dépendance n'existant qu'après le premier.
- Croire qu'un état convergé le reste : sans rejouer le code, la dérive revient.

## À retenir

- De la réalité vers l'état décrit, passage après passage.
- Un plan « No changes » : convergé.
- Rejouer régulièrement pour rester convergé.
