---
mot: FILTER
titre: Bloc filter
niveau: 2
voir_aussi: [DATASOURCE, PROVIDER, RESOURCE]
docs:
  - titre: "Fournisseur AWS – Source de données aws_ami"
    url: https://registry.terraform.io/providers/hashicorp/aws/latest/docs/data-sources/ami
defis:
  - affirmation: "Un bloc `filter` supprime les ressources qui ne correspondent pas."
    reponse: faux
    explication: "Il ne fait que restreindre une recherche en lecture."
    phrase: "Croire qu'un filtre agit sur l'infrastructure : il ne fait que restreindre une recherche."
  - affirmation: "Un bloc `filter` s'écrit avec un `name` et une liste `values`."
    reponse: vrai
    explication: "Le nom désigne le critère, les valeurs celles acceptées."
    phrase: "Un filtre, c'est un `name` et des `values`."
---

## Définition

Le bloc **`filter`** d'une source de données AWS **restreint la recherche** d'un objet existant selon un critère. Il évite d'écrire un identifiant en dur.

## Analogie

Les cases à cocher d'un site de petites annonces : elles réduisent les résultats sans rien supprimer.

## En pratique

```hcl
data "aws_ami" "ubuntu" {
  most_recent = true
  owners      = ["099720109477"]
  filter {               # critère de recherche
    name   = "name"
    values = ["ubuntu/images/*24.04*"]
  }
}
```

## Pièges courants

- Croire qu'un filtre agit sur l'infrastructure : il ne fait que restreindre une recherche.
- Filtrer trop large : sans `most_recent`, plusieurs images trouvées provoquent une erreur.

## À retenir

- Un filtre, c'est un `name` et des `values`.
- Plusieurs blocs `filter` se cumulent.
