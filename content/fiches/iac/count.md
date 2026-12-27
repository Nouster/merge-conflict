---
mot: COUNT
titre: count
niveau: 1
voir_aussi: [FOREACH, RESOURCE, BOUCLE]
docs:
  - titre: Documentation de Terraform – count
    url: https://developer.hashicorp.com/terraform/language/meta-arguments/count
defis:
  - affirmation: "count et for_each peuvent être utilisés ensemble sur une ressource."
    reponse: faux
    explication: "Terraform l'interdit : il faut choisir."
    phrase: "Mettre count et for_each sur le même bloc : Terraform refuse."
  - affirmation: "count = 0 ne crée aucune copie de la ressource."
    reponse: vrai
    explication: "C'est une façon courante de rendre une ressource optionnelle."
    phrase: "count à 0 ou 1 rend une ressource facultative."
---

## Définition

**count** est un **méta-argument** Terraform qui crée **N copies** d'une ressource ou d'un module, numérotées par `count.index`.

## Analogie

Commander trois chaises identiques, numérotées 0, 1 et 2.

## En pratique

```hcl
resource "aws_instance" "web" {
  count         = 3
  ami           = var.ami
  instance_type = "t3.micro"
  tags          = { Name = "web-${count.index}" }
}
```

## Pièges courants

- Mettre count et for_each sur le même bloc : Terraform refuse.
- Oublier l'index pour désigner une copie : `aws_instance.web[0]`.

## À retenir

- count à 0 ou 1 rend une ressource facultative.
- Pour des clés stables, `for_each`.
