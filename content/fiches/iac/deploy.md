---
mot: DEPLOY
titre: cdk deploy
niveau: 3
voir_aussi: [APPLY, PULUMI]
docs:
  - titre: Documentation AWS CDK – cdk deploy
    url: https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-deploy.html
defis:
  - affirmation: "`cdk synth` crée les ressources dans le compte AWS."
    reponse: faux
    explication: "`synth` produit seulement le modèle CloudFormation."
    phrase: "Croire que `cdk synth` crée quelque chose : seul `deploy` le fait."
  - affirmation: "`cdk deploy` passe par CloudFormation."
    reponse: vrai
    explication: "Le CDK génère un modèle puis le déploie."
    phrase: "Déployer, c'est envoyer la pile."
---

## Définition

**`cdk deploy`** **crée ou met à jour** dans AWS les ressources décrites par une application **CDK**.

## Analogie

Après avoir dessiné le plan, on lance le chantier.

## En pratique

```bash
cdk diff    # ce qui va changer
cdk deploy  # applique
```

## Pièges courants

- Croire que `cdk synth` crée quelque chose : seul `deploy` le fait.
- Déployer sans regarder `cdk diff` et remplacer une ressource par surprise.

## À retenir

- Déployer, c'est envoyer la pile.
- Regarder le `diff` d'abord.
