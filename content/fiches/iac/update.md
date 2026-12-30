---
mot: UPDATE
titre: "Mise à jour d'une pile (update)"
niveau: 1
voir_aussi: [PLAN]
docs:
  - titre: "AWS – Mettre à jour une pile CloudFormation"
    url: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks.html
defis:
  - affirmation: "Une mise à jour de pile ne remplace jamais une ressource."
    reponse: faux
    explication: "Certaines propriétés ne se changent qu'en remplaçant la ressource."
    phrase: "Croire qu'une mise à jour est sans risque : elle peut remplacer une ressource."
  - affirmation: "Un change set permet de voir les changements avant de les appliquer."
    reponse: vrai
    explication: "Il liste les ajouts, modifications et remplacements prévus."
    phrase: "Le change set annonce ce que la mise à jour fera."
---

## Définition

Un **update** **modifie une pile existante** à partir d'un nouveau modèle. CloudFormation ne touche que ce qui change.

## Analogie

Rénover une maison sur nouveaux plans : parfois on repeint, parfois on reconstruit un mur.

## En pratique

```bash
aws cloudformation update-stack --stack-name demo \
  --template-body file://demo.yaml # nouveau modèle
```

## Pièges courants

- Croire qu'une mise à jour est sans risque : elle peut remplacer une ressource.
- Appliquer sans lire le change set.

## À retenir

- Le change set annonce ce que la mise à jour fera.
- Un remplacement est possible.
