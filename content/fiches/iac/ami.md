---
mot: AMI
titre: AMI
niveau: 3
voir_aussi: [PACKER, BAKE, DATASOURCE]
docs:
  - titre: Documentation d'AWS – Amazon Machine Images
    url: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AMIs.html
defis:
  - affirmation: "Un même identifiant d'AMI marche dans toutes les régions AWS."
    reponse: faux
    explication: "Chaque région a les siens."
    phrase: "Écrire un identifiant d'AMI en dur et déployer dans une autre région."
  - affirmation: "On peut copier une AMI d'une région à une autre."
    reponse: vrai
    explication: "Elle y reçoit un nouvel identifiant."
    phrase: "Son identifiant change d'une région à l'autre."
---

## Définition

Une **AMI** (Amazon Machine Image) est une **image de machine** chez AWS : système, logiciels et réglages prêts à démarrer. Son identifiant (`ami-…`) est **propre à une région**.

## Analogie

Un patron de couture : on en tire autant de vêtements identiques que l'on veut.

## En pratique

```bash
aws ec2 describe-images --owners self \
  --filters "Name=name,Values=web-*" \
  --query 'Images[].[ImageId,Name,CreationDate]' --output table
```

## Pièges courants

- Écrire un identifiant d'AMI en dur et déployer dans une autre région.
- Garder des centaines d'anciennes images : leur stockage est facturé.

## À retenir

- Une AMI est une image de machine AWS.
- Son identifiant change d'une région à l'autre.
