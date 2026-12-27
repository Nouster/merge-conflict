---
mot: DELETE
titre: Delete
niveau: 1
voir_aussi: [DESTROY]
docs:
  - titre: Documentation de CloudFormation – Supprimer une pile
    url: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-console-delete-stack.html
defis:
  - affirmation: "Supprimer une pile CloudFormation laisse toujours ses ressources en place."
    reponse: faux
    explication: "Par défaut, la plupart des ressources sont supprimées avec elle."
    phrase: "Supprimer une pile « vide de sens » : ses ressources partent avec."
  - affirmation: "Une politique de suppression peut conserver une ressource."
    reponse: vrai
    explication: "DeletionPolicy: Retain la garde."
    phrase: "Retain protège une ressource de la suppression."
---

## Définition

**Delete** est l'action qui **supprime** une ressource ou une pile. Chez CloudFormation, supprimer la pile supprime en principe ses ressources.

## Analogie

Démonter un échafaudage : tout ce qui tient dessus part avec.

## En pratique

```bash
aws cloudformation delete-stack --stack-name demo
```

## Pièges courants

- Supprimer une pile « vide de sens » : ses ressources partent avec.
- Se tromper de compte ou de région avant de lancer la commande.

## À retenir

- Retain protège une ressource de la suppression.
- `Retain` ou un instantané protègent.
