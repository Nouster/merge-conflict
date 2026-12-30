---
mot: VERSION
titre: "terraform version"
niveau: 2
voir_aussi: [TERRAFORM, PROVIDER]
docs:
  - titre: "Terraform – commande version"
    url: https://developer.hashicorp.com/terraform/cli/commands/version
defis:
  - affirmation: "`terraform version` met Terraform à jour."
    reponse: faux
    explication: "Il ne fait qu'afficher la version."
    phrase: "Travailler à plusieurs avec des versions différentes sans contrainte."
  - affirmation: "`terraform version` liste aussi les providers installés après `init`."
    reponse: vrai
    explication: "Avec leur version choisie."
    phrase: "Elle informe."
---

## Définition

**`terraform version`** **affiche la version** de Terraform et des providers du projet : la première chose à vérifier quand deux postes divergent.

## Analogie

La plaque au dos d'un appareil, qui dit quel modèle on a sous la main.

## En pratique

```bash
terraform version         # outil et providers
terraform version -json   # pour un script
```

## Pièges courants

- Travailler à plusieurs avec des versions différentes sans contrainte.
- Croire que le fichier de verrou fixe la version de Terraform : il fixe les providers.

## À retenir

- Elle informe.
- `required_version` impose une contrainte.
