---
mot: TEST
titre: terraform test
niveau: 2
voir_aussi: [VALIDATE, PLAN, TERRATEST, MODULE]
docs:
  - titre: "Documentation Terraform – Commande test"
    url: https://developer.hashicorp.com/terraform/cli/commands/test
defis:
  - affirmation: "`terraform test` ne crée jamais de ressources réelles."
    reponse: faux
    explication: "Par défaut, un bloc `run` applique la configuration, puis détruit."
    phrase: "Croire les tests sans coût : par défaut, ils créent de vraies ressources."
  - affirmation: "Les tests Terraform s'écrivent dans des fichiers `.tftest.hcl`."
    reponse: vrai
    explication: "La commande les découvre et exécute leurs blocs `run`."
    phrase: "Les tests sont des fichiers `.tftest.hcl` avec des blocs `run`."
---

## Définition

**`terraform test`** exécute les **fichiers de tests d'un module** pour vérifier son comportement. Chaque bloc `run` lance un `plan` ou un `apply`, puis contrôle des assertions.

## Analogie

Un banc d'essai : on monte la pièce, on mesure, puis on démonte.

## En pratique

```hcl
# nom.tftest.hcl
run "nom_du_bucket" {
  command = plan        # pas de ressource créée
  assert {
    condition     = aws_s3_bucket.logs.bucket == "demo-logs"
    error_message = "Nom inattendu"
  }
}
```

## Pièges courants

- Croire les tests sans coût : par défaut, ils créent de vraies ressources.
- La confondre avec `terraform validate`, qui ne vérifie que la cohérence de la configuration.

## À retenir

- Les tests sont des fichiers `.tftest.hcl` avec des blocs `run`.
- `command = plan` évite de créer.
