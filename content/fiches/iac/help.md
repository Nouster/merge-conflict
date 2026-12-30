---
mot: HELP
titre: "-help"
niveau: 2
voir_aussi: [TERRAFORM, PLAN, VALIDATE]
docs:
  - titre: Documentation de Terraform – Commandes
    url: https://developer.hashicorp.com/terraform/cli/commands
defis:
  - affirmation: "`terraform apply -help` applique puis affiche l'aide."
    reponse: faux
    explication: "L'aide s'affiche sans rien exécuter."
    phrase: "Craindre que `-help` lance la commande : il ne fait qu'expliquer."
  - affirmation: "`terraform -help` liste les commandes disponibles."
    reponse: vrai
    explication: "On peut ensuite demander l'aide de chacune."
    phrase: "L'aide est dans le terminal."
---

## Définition

**`-help`** **affiche le mode d'emploi** d'une commande Terraform : son rôle et ses options.

## Analogie

La notice pliée dans la boîte : on la lit sans allumer l'appareil.

## En pratique

```bash
terraform -help       # liste des commandes
terraform plan -help  # options de plan
```

## Pièges courants

- Craindre que `-help` lance la commande : il ne fait qu'expliquer.
- Chercher une option en ligne pour une autre version que la sienne.

## À retenir

- L'aide est dans le terminal.
- Aide générale ou par commande.
