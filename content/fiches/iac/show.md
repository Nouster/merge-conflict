---
mot: SHOW
titre: "terraform show"
niveau: 2
voir_aussi: [STATE, PLAN]
docs:
  - titre: "Terraform – commande show"
    url: https://developer.hashicorp.com/terraform/cli/commands/show
defis:
  - affirmation: "`terraform show` applique le plan qu'on lui donne."
    reponse: faux
    explication: "Il se contente de l'afficher."
    phrase: "Publier la sortie JSON : les secrets y sont en clair."
  - affirmation: "`terraform show` peut afficher un plan enregistré en JSON."
    reponse: vrai
    explication: "Avec l'option `-json`."
    phrase: "sous une forme lisible ou en JSON."
---

## Définition

**`terraform show`** **affiche le contenu d'un état ou d'un plan** enregistré, sous une forme lisible ou en JSON.

## Analogie

Ouvrir un dossier pour le lire : rien n'est signé ni modifié.

## En pratique

```bash
terraform plan -out=tfplan
terraform show tfplan        # relit le plan enregistré
terraform show -json tfplan  # pour un outil
```

## Pièges courants

- Publier la sortie JSON : les secrets y sont en clair.
- Ouvrir le fichier de plan avec un éditeur : il est binaire.

## À retenir

- Lecture seule.
- État ou plan.
