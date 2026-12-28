---
mot: LIFECYCLE
titre: Bloc lifecycle
niveau: 2
voir_aussi: [RECREER, DESTROY, RESOURCE]
docs:
  - titre: Documentation de Terraform – lifecycle
    url: https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle
defis:
  - affirmation: "`prevent_destroy` empêche aussi de supprimer la ressource dans la console du cloud."
    reponse: faux
    explication: "Il ne protège que de Terraform."
    phrase: "Croire que `prevent_destroy` protège contre un clic dans la console."
  - affirmation: "`create_before_destroy` crée la remplaçante avant de supprimer l'ancienne."
    reponse: vrai
    explication: "Sans coupure."
    phrase: "create_before_destroy évite une coupure."
---

## Définition

Le bloc **lifecycle** règle la façon dont Terraform **crée, remplace et supprime** une ressource : `prevent_destroy` bloque sa destruction tant qu'elle reste dans le code, `create_before_destroy` évite une coupure, `ignore_changes` ignore un argument modifié ailleurs.

## Analogie

Les consignes de manipulation sur un colis : fragile, ne pas retourner.

## En pratique

```hcl
resource "aws_db_instance" "principale" {
  identifier = "base-prod"

  lifecycle {
    prevent_destroy = true
    ignore_changes  = [tags]
  }
}
```

## Pièges courants

- Croire que `prevent_destroy` protège contre un clic dans la console.
- Abuser de `ignore_changes` : on cache la dérive au lieu de la corriger.

## À retenir

- lifecycle règle création, remplacement et suppression.
- create_before_destroy évite une coupure.
