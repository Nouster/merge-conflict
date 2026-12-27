---
mot: APPLY
titre: Apply
niveau: 2
voir_aussi: [PLAN, STATE, DESTROY]
docs:
  - titre: Terraform – La commande apply
    url: https://developer.hashicorp.com/terraform/cli/commands/apply
defis:
  - affirmation: "`terraform apply` ne modifie jamais l'état."
    reponse: faux
    explication: "Il met l'état à jour avec les ressources créées."
    phrase: "Met à jour l'état."
  - affirmation: "Sans `-auto-approve`, `terraform apply` demande de taper `yes`."
    reponse: vrai
    explication: "C'est le dernier garde-fou."
    phrase: "Demande `yes` sauf avec `-auto-approve`."
---

## Définition

**`apply`** exécute **pour de bon** les changements d'un plan : il crée, modifie ou supprime les ressources, puis met à jour l'état. Sans plan enregistré, il affiche le plan et demande de taper `yes`, sauf avec `-auto-approve`.

## Analogie

Appuyer sur « imprimer » après l'aperçu : cette fois, le papier sort pour de bon.

## En pratique

```bash
terraform apply plan.tfplan
```

## Pièges courants

- Utiliser `-auto-approve` en production sans relecture : plus de garde-fou avant une suppression.
- Lancer `apply` depuis deux postes : sans verrouillage de l'état, l'un écrase le travail de l'autre.

## À retenir

- Exécute pour de bon les changements du plan.
- Demande `yes` sauf avec `-auto-approve`.
- Met à jour l'état.
