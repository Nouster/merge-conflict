---
mot: IMPORT
titre: Import
niveau: 3
voir_aussi: [STATE, PLAN, DERIVE]
docs:
  - titre: Terraform – Importer des ressources existantes
    url: https://developer.hashicorp.com/terraform/cli/import
defis:
  - affirmation: "`terraform import` écrit automatiquement le bloc `resource` dans le code."
    reponse: faux
    explication: "La commande classique ne rattache qu'à l'état : le code reste à écrire."
    phrase: "N'écrit pas le code, sauf avec `-generate-config-out`."
  - affirmation: "Après un import, `terraform plan` peut encore proposer des changements."
    reponse: vrai
    explication: "Si le code ne décrit pas exactement la ressource."
    phrase: "Oublier de relire le plan après l'import : le code et la ressource peuvent encore différer."
---

## Définition

**`import`** rattache à l'état Terraform une **ressource qui existe déjà** (créée à la main). Terraform la gère ensuite comme les autres. Il faut écrire le bloc `resource` correspondant, puis vérifier avec `plan`.

## Analogie

Inscrire au registre un meuble acheté avant la création du registre : il était là avant, il est désormais suivi.

## En pratique

```bash
terraform import aws_instance.web i-0abc123
```

```hcl
import {
  to = aws_instance.web
  id = "i-0abc123"
}
```

## Pièges courants

- Importer sans avoir écrit le bloc `resource` correspondant : la commande classique ne le génère pas.
- Oublier de relire le plan après l'import : le code et la ressource peuvent encore différer.

## À retenir

- Rattache une ressource existante à l'état.
- N'écrit pas le code, sauf avec `-generate-config-out`.
- Toujours relire `plan` ensuite.
