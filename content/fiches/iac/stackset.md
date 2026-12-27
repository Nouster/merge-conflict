---
mot: STACKSET
titre: "StackSet"
niveau: 3
voir_aussi: [LANDINGZONE, COMPTE]
docs:
  - titre: "AWS CloudFormation – StackSets"
    url: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/what-is-cfnstacksets.html
defis:
  - affirmation: "Une pile CloudFormation ordinaire se déploie d'elle-même dans tous les comptes."
    reponse: faux
    explication: "Une pile vit dans un compte et une région."
    phrase: "Confondre pile et StackSet : une pile reste dans un seul compte et une seule région."
  - affirmation: "Un StackSet déploie le même modèle dans plusieurs comptes et régions."
    reponse: vrai
    explication: "Il crée une pile par couple compte et région."
    phrase: "Un StackSet, un modèle, plusieurs comptes et régions."
---

## Définition

Un **StackSet** déploie **un même modèle** CloudFormation dans **plusieurs comptes et régions** en une opération, pour garder un socle identique partout.

## Analogie

Une circulaire envoyée à toutes les agences : un seul texte, appliqué dans chacune.

## En pratique

```bash
aws cloudformation create-stack-set --stack-set-name socle \
  --template-body file://socle.yaml
aws cloudformation create-stack-instances --stack-set-name socle \
  --accounts 111122223333 --regions eu-west-3  # où déployer
```

## Pièges courants

- Confondre pile et StackSet : une pile reste dans un seul compte et une seule région.
- Créer le StackSet et croire que c'est déployé : sans instances de pile, rien n'existe dans les comptes.

## À retenir

- Un StackSet, un modèle, plusieurs comptes et régions.
- Chaque instance est une pile dans un compte et une région.
