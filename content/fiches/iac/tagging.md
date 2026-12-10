---
mot: TAGGING
titre: Étiquetage des ressources
niveau: 3
voir_aussi: [FACTURE, FINOPS, POLICY]
docs:
  - titre: AWS – Bonnes pratiques d'étiquetage
    url: https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html
defis:
  - affirmation: "Les tags sont décoratifs et n'ont pas d'effet."
    reponse: faux
    explication: "Ils servent à la facturation et aux droits."
    phrase: "Laisser chacun inventer ses noms de tags : `Team`, `equipe`, `owner`… la facture est illisible."
  - affirmation: "`default_tags` dans le provider pose les mêmes tags sur toutes les ressources."
    reponse: vrai
    explication: "Sans les répéter."
    phrase: "`default_tags` les pose partout sans répétition."
---

## Définition

Le **tagging** consiste à poser des **étiquettes** sur chaque ressource : équipe, projet, environnement. Elles servent à **répartir la facture**, à filtrer, et parfois à donner des droits. Une règle de gouvernance peut refuser une ressource sans tags.

## Analogie

Les étiquettes sur les cartons d'un déménagement : chacun sait à qui il est et où il va.

## En pratique

```hcl
provider "aws" {
  region = "eu-west-3"

  default_tags {
    tags = {
      equipe = "paie"
      env    = "prod"
    }
  }
}
```

## Pièges courants

- Laisser chacun inventer ses noms de tags : `Team`, `equipe`, `owner`… la facture est illisible.
- Oublier les ressources créées à la main : elles échappent à tout.

## À retenir

- Les tags répartissent la facture et filtrent les ressources.
- `default_tags` les pose partout sans répétition.
