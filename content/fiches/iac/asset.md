---
mot: ASSET
titre: "Asset CDK"
niveau: 3
voir_aussi: [BUCKET]
docs:
  - titre: "AWS CDK – Les assets"
    url: https://docs.aws.amazon.com/cdk/v2/guide/assets.html
defis:
  - affirmation: "Un asset CDK reste sur ton poste après le déploiement."
    reponse: faux
    explication: "Il est publié dans un bucket S3 ou un registre d'images."
    phrase: "Croire que le code Lambda local est lu à l'exécution : c'est la copie publiée qui sert."
  - affirmation: "Un asset peut être une image Docker construite localement."
    reponse: vrai
    explication: "CDK la publie dans un registre ECR."
    phrase: "Fichiers vers S3, images vers ECR."
---

## Définition

Un **asset** est un **fichier, dossier ou image locale** que CDK envoie avec le déploiement, pour que le code et l'infrastructure partent ensemble.

## Analogie

Les cartons qui partent avec le plan de l'appartement, le jour du déménagement.

## En pratique

```javascript
new lambda.Function(this, "Fn", {
  runtime: lambda.Runtime.NODEJS_20_X,
  handler: "index.handler",
  code: lambda.Code.fromAsset("lambda"), // dossier envoyé
});
```

## Pièges courants

- Croire que le code Lambda local est lu à l'exécution : c'est la copie publiée qui sert.
- Embarquer des fichiers inutiles ou secrets dans le dossier.

## À retenir

- Fichiers vers S3, images vers ECR.
- Stocké dans S3 ou ECR.
