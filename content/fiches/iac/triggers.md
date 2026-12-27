---
mot: TRIGGERS
titre: "triggers_replace"
niveau: 2
voir_aussi: [LIFECYCLE, RESOURCE, TAINT]
docs:
  - titre: "Terraform – ressource terraform_data"
    url: https://developer.hashicorp.com/terraform/language/resources/terraform-data
defis:
  - affirmation: "Un provisioner d'un `terraform_data` se relance à chaque apply."
    reponse: faux
    explication: "Seulement à la création, donc au remplacement."
    phrase: "Y mettre `timestamp()` : remplacement à chaque apply."
  - affirmation: "Changer `triggers_replace` remplace la ressource `terraform_data`."
    reponse: vrai
    explication: "Ses provisioners sont alors rejoués."
    phrase: "Les provisioners sont rejoués."
---

## Définition

**`triggers_replace`** liste des **valeurs qui, en changeant, remplacent** un `terraform_data` et relancent ses provisioners.

## Analogie

Une étiquette de version : quand elle change, on refait l'installation.

## En pratique

```hcl
resource "terraform_data" "init" {
  triggers_replace = [aws_instance.web.id]  # nouveau serveur : on rejoue
  provisioner "local-exec" {
    command = "echo pret"
  }
}
```

## Pièges courants

- Y mettre `timestamp()` : remplacement à chaque apply.
- Le confondre avec `input`, qui ne force pas le remplacement.

## À retenir

- Un changement remplace.
- Les provisioners sont rejoués.
