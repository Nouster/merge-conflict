---
mot: RESOURCE
titre: Bloc resource
niveau: 1
voir_aussi: [ARGUMENT, BLOC, PROVIDER]
docs:
  - titre: Documentation de Terraform – Les ressources
    url: https://developer.hashicorp.com/terraform/language/resources/syntax
defis:
  - affirmation: "Les deux étiquettes d'un bloc resource sont deux noms au choix."
    reponse: faux
    explication: "La première est un type imposé."
    phrase: "Renommer le nom local sans précaution : Terraform croit à une ressource supprimée puis recréée."
  - affirmation: "On désigne une ressource par son type et son nom : `aws_instance.web`."
    reponse: vrai
    explication: "Pour s'y référer ailleurs."
    phrase: "On s'y réfère avec `type.nom`."
---

## Définition

Un bloc **resource** décrit un **objet à créer** chez un fournisseur : une machine, un réseau, un bucket. Il porte deux étiquettes : le **type** (`aws_instance`), fourni par le provider, et un **nom local** (`web`) choisi par toi.

## Analogie

Une ligne de bon de commande : la référence du catalogue, puis ton propre surnom pour l'article.

## En pratique

```hcl
resource "aws_instance" "web" {
  ami           = "ami-0abc123"
  instance_type = "t3.micro"
}

output "ip_web" {
  value = aws_instance.web.public_ip
}
```

## Pièges courants

- Renommer le nom local sans précaution : Terraform croit à une ressource supprimée puis recréée.
- Inventer un type : il doit exister dans le provider.

## À retenir

- Deux étiquettes : le type du provider, puis un nom local.
- On s'y réfère avec `type.nom`.
