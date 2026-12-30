---
mot: GLACIER
titre: "S3 Glacier"
niveau: 3
voir_aussi: [ASSET, DRIFT]
docs:
  - titre: "Amazon S3 – Classes de stockage"
    url: https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html
defis:
  - affirmation: "Toutes les classes Glacier se lisent instantanément."
    reponse: faux
    explication: "Certaines demandent une restauration avant lecture."
    phrase: "Archiver des données utiles en urgence : la restauration peut durer des heures."
  - affirmation: "Une règle de cycle de vie peut envoyer des objets vers Glacier."
    reponse: vrai
    explication: "La transition est automatique après un délai choisi."
    phrase: "Le cycle de vie archive tout seul."
---

## Définition

**Glacier** désigne les classes de stockage S3 **d'archives à bas coût**, pour des données gardées longtemps et rarement relues.

## Analogie

Un garde-meuble lointain : peu cher, mais il faut demander ses cartons à l'avance.

## En pratique

```hcl
resource "aws_s3_object" "archive" {
  bucket        = "mes-archives"
  key           = "2020.tar"
  source        = "2020.tar"
  storage_class = "GLACIER" # archive
}
```

## Pièges courants

- Archiver des données utiles en urgence : la restauration peut durer des heures.
- Archiver une foule de petits fichiers : des frais s'ajoutent par objet.

## À retenir

- Le cycle de vie archive tout seul.
- Lecture plus lente.
