---
mot: REF
titre: Fonction Ref de CloudFormation
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Fonction Ref de CloudFormation
  url: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-ref.html
defis:
- affirmation: La valeur renvoyée par Ref dépend du type de ressource.
  reponse: vrai
  explication: Ref relie les éléments d'un modèle.
  phrase: Ref relie les éléments d'un modèle
- affirmation: La fonction Ref renvoie toujours l'ARN d'une ressource.
  reponse: faux
  explication: Selon la ressource, on obtient un nom ou un ID, sinon il faut GetAtt.
  phrase: 'Attendre toujours un ARN : selon la ressource, on obtient un nom ou un ID, sinon il faut GetAtt.'
---

## Définition

Ref **renvoie la valeur d'un paramètre ou l'identifiant d'une ressource** du modèle. Elle relie les ressources entre elles sans écrire d'identifiant en dur.

## Analogie

Dire « la clé de cette porte » au lieu de recopier son numéro.

## En pratique

```yaml
Parameters:
  Nom: {Type: String}
Resources:
  Seau:
    Type: AWS::S3::Bucket
    Properties:
      BucketName: !Ref Nom   # valeur du paramètre
Outputs:
  SeauCree: {Value: !Ref Seau}
```

## Pièges courants

- Attendre toujours un ARN : selon la ressource, on obtient un nom ou un ID, sinon il faut GetAtt.
- Écrire l'identifiant en dur : le modèle ne fonctionne alors que dans un compte.

## À retenir

- Ref relie les éléments d'un modèle
- Pour un autre attribut, utiliser Fn GetAtt
