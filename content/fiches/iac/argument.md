---
mot: ARGUMENT
titre: Argument d'une ressource
niveau: 1
voir_aussi: [RESOURCE, BLOC, HCL]
docs:
  - titre: "Documentation de Terraform – Syntaxe : arguments et blocs"
    url: https://developer.hashicorp.com/terraform/language/syntax/configuration
defis:
  - affirmation: "L'ordre des arguments dans un bloc change le résultat."
    reponse: faux
    explication: "L'ordre est libre."
    phrase: "Écrire `instance_type: \"t3.micro\"` comme en YAML : HCL attend `=`."
  - affirmation: "Un argument s'écrit `nom = valeur`."
    reponse: vrai
    explication: "Un signe égal, pas deux-points."
    phrase: "Chaque ressource a ses arguments, décrits par le provider."
---

## Définition

Un **argument** donne une valeur à un réglage d'une ressource : `bucket = "logs"`. Chaque type de ressource a ses arguments, certains obligatoires, d'autres facultatifs, listés dans la documentation du provider.

## Analogie

Les cases d'un bon de commande : taille, couleur, quantité.

## En pratique

```hcl
resource "aws_instance" "web" {
  ami           = "ami-0abc123"
  instance_type = "t3.micro"
}
```

## Pièges courants

- Écrire `instance_type: "t3.micro"` comme en YAML : HCL attend `=`.
- Oublier un argument obligatoire : `validate` le signale.

## À retenir

- Un argument s'écrit `nom = valeur`.
- Chaque ressource a ses arguments, décrits par le provider.
