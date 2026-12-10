---
mot: DEPENDSON
titre: depends_on
niveau: 2
voir_aussi: [IMPLICITE, GRAPH, RESOURCE]
docs:
  - titre: Documentation de Terraform – depends_on
    url: https://developer.hashicorp.com/terraform/language/meta-arguments/depends_on
defis:
  - affirmation: "Il faut un depends_on pour chaque référence entre ressources."
    reponse: faux
    explication: "Une référence suffit."
    phrase: "En mettre partout « par sécurité » : le plan devient plus lent et plus prudent que nécessaire."
  - affirmation: "depends_on sert quand une dépendance n'apparaît dans aucun argument."
    reponse: vrai
    explication: "Une dépendance cachée."
    phrase: "Une référence crée déjà une dépendance."
---

## Définition

`depends_on` déclare une **dépendance à la main**, quand Terraform ne peut pas la deviner : par exemple, une appli qui a besoin d'un rôle IAM qu'elle ne référence pas directement. Dans les autres cas, une référence suffit.

## Analogie

Préciser à l'électricien qu'il passe après le plâtrier, même si rien ne l'indique sur le plan.

## En pratique

```hcl
resource "aws_instance" "appli" {
  ami           = "ami-0abc123"
  instance_type = "t3.micro"

  depends_on = [aws_iam_role_policy.lecture_s3]
}
```

## Pièges courants

- En mettre partout « par sécurité » : le plan devient plus lent et plus prudent que nécessaire.
- L'oublier pour une dépendance réellement cachée : l'ordre de création est faux.

## À retenir

- depends_on sert aux dépendances que Terraform ne voit pas.
- Une référence crée déjà une dépendance.
