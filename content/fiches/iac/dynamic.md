---
mot: DYNAMIC
titre: Bloc dynamic
niveau: 2
voir_aussi: [FOREACH, LIST, RESOURCE]
docs:
  - titre: "Documentation Terraform – Blocs dynamic"
    url: https://developer.hashicorp.com/terraform/language/expressions/dynamic-blocks
defis:
  - affirmation: "Un bloc `dynamic` crée plusieurs ressources."
    reponse: faux
    explication: "Il répète des blocs à l'intérieur d'une ressource ; `for_each` sur la ressource en crée plusieurs."
    phrase: "Confondre avec `for_each` sur une ressource : `dynamic` répète des blocs internes."
  - affirmation: "Un bloc `dynamic` contient un bloc `content` qui décrit chaque répétition."
    reponse: vrai
    explication: "`content` est le gabarit."
    phrase: "`dynamic` + `for_each` + `content`."
---

## Définition

Un bloc **`dynamic`** **génère des blocs imbriqués répétés** à partir d'une collection, au lieu de les écrire un à un.

## Analogie

Un tampon qu'on applique une fois par nom de la liste.

## En pratique

```hcl
resource "aws_security_group" "web" {
  dynamic "ingress" {        # un bloc par port
    for_each = var.ports
    content {
      from_port = ingress.value
      to_port   = ingress.value
      protocol  = "tcp"
    }
  }
}
```

## Pièges courants

- Confondre avec `for_each` sur une ressource : `dynamic` répète des blocs internes.
- En abuser : la configuration devient difficile à relire.

## À retenir

- `dynamic` + `for_each` + `content`.
- L'itérateur porte le nom du bloc.
