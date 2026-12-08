---
mot: HCL
titre: HCL
niveau: 1
voir_aussi: [TERRAFORM, PROVISIONING]
docs:
  - titre: Le langage de Terraform
    url: https://developer.hashicorp.com/terraform/language
defis:
  - affirmation: "Les fichiers `.tf` s'écrivent en YAML."
    reponse: faux
    explication: "Ils s'écrivent en HCL, avec des blocs et des accolades."
    phrase: "Écrire du YAML dans un fichier `.tf` : HCL a ses accolades et ses `=`."
  - affirmation: "`terraform validate` vérifie la syntaxe des fichiers HCL."
    reponse: vrai
    explication: "Avant tout `apply`."
    phrase: "`terraform validate` vérifie la syntaxe."
---

## Définition

**HCL** (HashiCorp Configuration Language) est le langage des fichiers `.tf`. Il s'organise en **blocs** (`resource`, `variable`, `output`) contenant des paramètres `clé = valeur`.

## Analogie

Un formulaire à remplir : chaque bloc est une rubrique, chaque ligne un champ.

## En pratique

```hcl
variable "region" {
  default = "eu-west-3"
}
```

## Pièges courants

- Écrire du YAML dans un fichier `.tf` : HCL a ses accolades et ses `=`.
- Oublier de fermer une accolade : l'erreur n'apparaît qu'au moment de planifier.

## À retenir

- Blocs et `clé = valeur`.
- `terraform validate` vérifie la syntaxe.
