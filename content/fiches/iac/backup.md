---
mot: BACKUP
titre: "Backup"
niveau: 1
voir_aussi: [AWS, CLOUD, ZONE]
docs:
  - titre: Fournisseur AWS de Terraform – aws_backup_plan
    url: https://registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/backup_plan
defis:
  - affirmation: "Des données répliquées n'ont pas besoin de sauvegarde."
    reponse: faux
    explication: "Une suppression est répliquée aussi."
    phrase: "Confondre réplication et sauvegarde : une suppression est répliquée aussi."
  - affirmation: "Une sauvegarde doit être testée par une restauration."
    reponse: vrai
    explication: "Sinon on ignore si elle est exploitable."
    phrase: "Teste la restauration, pas seulement la copie."
---

## Définition

Un **backup** est une **copie des données** conservée à part, pour les **restaurer** après une erreur ou une panne.

## Analogie

Le double des clés rangé chez un voisin : inutile au quotidien, précieux le jour où l'on perd les siennes.

## En pratique

```hcl
resource "aws_backup_plan" "nuit" {
  name = "nuit"
  rule {
    rule_name         = "quotidienne"
    target_vault_name = "coffre"
    schedule          = "cron(0 2 * * ? *)"  # chaque nuit
  }
}
```

## Pièges courants

- Confondre réplication et sauvegarde : une suppression est répliquée aussi.
- Ne jamais essayer de restaurer.

## À retenir

- Une copie à part.
- Teste la restauration, pas seulement la copie.
