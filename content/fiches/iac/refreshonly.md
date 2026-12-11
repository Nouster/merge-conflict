---
mot: REFRESHONLY
titre: -refresh-only
niveau: 2
voir_aussi: [DERIVE, STATE, PLAN]
docs:
  - titre: Documentation de Terraform – Mode refresh-only
    url: https://developer.hashicorp.com/terraform/cli/commands/plan#planning-modes
defis:
  - affirmation: "`-refresh-only` remet l'infrastructure conforme au code."
    reponse: faux
    explication: "Il met seulement l'état à jour."
    phrase: "Croire qu'il corrige la dérive : il l'enregistre, c'est tout."
  - affirmation: "`plan -refresh-only` montre ce qui a changé hors de Terraform."
    reponse: vrai
    explication: "Un détecteur de dérive."
    phrase: "Avec plan, il montre la dérive."
---

## Définition

`-refresh-only` relit les ressources réelles et met **l'état à jour**, **sans rien modifier** chez le fournisseur. Avec `plan`, il montre la dérive ; avec `apply`, il accepte ces changements dans l'état.

## Analogie

Faire l'inventaire du magasin sans rien déplacer dans les rayons.

## En pratique

```bash
terraform plan -refresh-only
terraform apply -refresh-only
```

## Pièges courants

- Croire qu'il corrige la dérive : il l'enregistre, c'est tout.
- Accepter la dérive sans reporter le changement dans le code.

## À retenir

- refresh-only met l'état à jour sans toucher au cloud.
- Avec plan, il montre la dérive.
