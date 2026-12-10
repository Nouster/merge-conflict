---
mot: RECREER
titre: Recréer une ressource
niveau: 2
voir_aussi: [LIFECYCLE, MOVED, PLAN]
docs:
  - titre: Documentation de Terraform – terraform plan
    url: https://developer.hashicorp.com/terraform/cli/commands/plan
defis:
  - affirmation: "`~` dans un plan signifie que la ressource sera recréée."
    reponse: faux
    explication: "`~` modifie sur place."
    phrase: "Appliquer sans lire un `-/+` sur une base de données."
  - affirmation: "Changer certains arguments, comme l'image d'une machine, force la recréation."
    reponse: vrai
    explication: "Pas de modification possible."
    phrase: "Certains arguments forcent la recréation."
---

## Définition

Certains changements ne peuvent pas se faire sur place : Terraform doit **détruire puis recréer** la ressource. Le plan l'annonce par `-/+` et `# forces replacement`. Pour une base de données, cela peut signifier une perte de données.

## Analogie

Changer les fondations : on ne retouche pas, on reconstruit.

## En pratique

```bash
# Repérer les recréations dans un plan avant d'appliquer
terraform plan -no-color | grep -E 'forces replacement|must be replaced'
```

## Pièges courants

- Appliquer sans lire un `-/+` sur une base de données.
- Oublier `create_before_destroy` sur un élément qui ne doit jamais manquer.

## À retenir

- `-/+` : la ressource sera détruite puis recréée.
- Certains arguments forcent la recréation.
