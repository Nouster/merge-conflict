---
mot: DATASOURCE
titre: Source de données
niveau: 2
voir_aussi: [RESOURCE, IMPORT, PROVIDER]
docs:
  - titre: Documentation de Terraform – Les sources de données
    url: https://developer.hashicorp.com/terraform/language/data-sources
defis:
  - affirmation: "Un bloc data crée la ressource si elle n'existe pas."
    reponse: faux
    explication: "Il ne fait que lire."
    phrase: "Utiliser `most_recent` sans filtre précis : l'image change à chaque plan et recrée la machine."
  - affirmation: "Un bloc data permet d'utiliser une ressource créée par une autre équipe."
    reponse: vrai
    explication: "Sans la gérer."
    phrase: "Pratique pour s'appuyer sur ce qu'une autre équipe a créé."
---

## Définition

Une **source de données** (bloc `data`) **lit** une ressource qui existe déjà, sans la gérer : la dernière image Ubuntu, un réseau créé par une autre équipe. Terraform ne la crée, ne la modifie et ne la détruit jamais.

## Analogie

Consulter l'annuaire : on lit l'adresse, on ne déménage personne.

## En pratique

```hcl
data "aws_ami" "ubuntu" {
  most_recent = true
  owners      = ["099720109477"]
}

resource "aws_instance" "web" {
  ami           = data.aws_ami.ubuntu.id
  instance_type = "t3.micro"
}
```

## Pièges courants

- Utiliser `most_recent` sans filtre précis : l'image change à chaque plan et recrée la machine.
- Confondre data et import : import fait gérer la ressource, data la lit seulement.

## À retenir

- data lit une ressource existante sans la gérer.
- Pratique pour s'appuyer sur ce qu'une autre équipe a créé.
