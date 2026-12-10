---
mot: IMPLICITE
titre: Dépendance implicite
niveau: 2
voir_aussi: [DEPENDSON, GRAPH, RESOURCE]
docs:
  - titre: Documentation de Terraform – Dépendances entre ressources
    url: https://developer.hashicorp.com/terraform/tutorials/configuration-language/dependencies
defis:
  - affirmation: "Une dépendance implicite doit être déclarée dans depends_on."
    reponse: faux
    explication: "Elle vient d'une référence."
    phrase: "Écrire un identifiant en dur au lieu d'une référence : la dépendance disparaît."
  - affirmation: "Référencer `aws_subnet.a.id` fait créer le sous-réseau avant la machine."
    reponse: vrai
    explication: "Automatiquement."
    phrase: "C'est la forme la plus fiable."
---

## Définition

Une dépendance **implicite** naît d'une **référence** : si une machine utilise `aws_subnet.a.id`, Terraform comprend qu'il faut d'abord créer le sous-réseau. C'est le cas le plus courant, et le plus fiable.

## Analogie

Une recette qui dit « avec la pâte de l'étape 2 » : l'ordre se déduit tout seul.

## En pratique

```hcl
resource "aws_subnet" "a" {
  vpc_id     = "vpc-0abc123"
  cidr_block = "10.0.1.0/24"
}

resource "aws_instance" "web" {
  ami           = "ami-0abc123"
  instance_type = "t3.micro"
  subnet_id     = aws_subnet.a.id
}
```

## Pièges courants

- Écrire un identifiant en dur au lieu d'une référence : la dépendance disparaît.
- Ajouter un depends_on qui double une référence : inutile.

## À retenir

- Une référence crée une dépendance implicite.
- C'est la forme la plus fiable.
