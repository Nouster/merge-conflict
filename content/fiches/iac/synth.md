---
mot: SYNTH
titre: cdk synth
niveau: 3
voir_aussi: [SCOPE, DRYRUN]
docs:
  - titre: "AWS CDK – cdk synth"
    url: https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-synth.html
defis:
  - affirmation: "`cdk synth` crée les ressources sur AWS."
    reponse: faux
    explication: "Il produit seulement le template ; `cdk deploy` déploie."
    phrase: "`synth` génère, `deploy` crée."
  - affirmation: "`cdk synth` produit un template CloudFormation."
    reponse: vrai
    explication: "Le CDK s'appuie sur CloudFormation pour déployer."
    phrase: "Le code CDK devient un template."
---

## Définition

**synth** (synthèse) est la commande du CDK qui **transforme le code en template CloudFormation**, sans rien déployer.

## Analogie

Imprimer le plan d'architecte à partir du modèle 3D : rien n'est encore construit.

## En pratique

```bash
cdk synth MaStack    # écrit le template dans cdk.out/
cdk diff MaStack     # compare avec l'existant
cdk deploy MaStack
```

## Pièges courants

- La confondre avec une synchronisation.
- Modifier à la main les fichiers de `cdk.out`.

## À retenir

- `synth` génère, `deploy` crée.
- Le code CDK devient un template.
