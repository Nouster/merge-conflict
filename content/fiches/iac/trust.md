---
mot: TRUST
titre: "Trust policy"
niveau: 3
voir_aussi: [POLICY, PROVIDER]
docs:
  - titre: "AWS IAM – Rôles"
    url: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
defis:
  - affirmation: "La trust policy d'un rôle liste les actions que ce rôle peut faire sur S3."
    reponse: faux
    explication: "Les actions sont dans les politiques de permissions."
    phrase: "Y mettre les permissions : la trust policy dit seulement qui peut endosser le rôle."
  - affirmation: "La trust policy d'un rôle désigne qui peut l'endosser."
    reponse: vrai
    explication: "Elle nomme les principaux autorisés à appeler AssumeRole."
    phrase: "Trust policy : qui peut endosser le rôle."
---

## Définition

La **trust policy** (politique de confiance) d'un rôle IAM désigne **qui peut l'endosser** : un service, un compte, un fournisseur d'identité. Elle ne dit pas ce que le rôle peut faire.

## Analogie

La liste des personnes autorisées à emprunter un badge, distincte des portes que ce badge ouvre.

## En pratique

```json
{ "Version": "2012-10-17",
  "Statement": [{ "Effect": "Allow",
    "Principal": { "Service": "ec2.amazonaws.com" },
    "Action": "sts:AssumeRole" }] }
```

## Pièges courants

- Y mettre les permissions : la trust policy dit seulement qui peut endosser le rôle.
- Ouvrir le principal à `*` : bien trop de monde pourrait endosser le rôle.

## À retenir

- Trust policy : qui peut endosser le rôle.
- Les permissions s'attachent à part.
