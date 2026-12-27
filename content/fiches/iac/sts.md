---
mot: STS
titre: AWS STS
niveau: 3
voir_aussi: [OIDC, GUARDRAIL]
docs:
  - titre: "AWS – STS"
    url: https://docs.aws.amazon.com/STS/latest/APIReference/welcome.html
defis:
  - affirmation: "STS délivre des clés qui n'expirent jamais."
    reponse: faux
    explication: "Ses identifiants sont temporaires."
    phrase: "Les identifiants STS expirent."
  - affirmation: "`aws sts get-caller-identity` affiche l'identité utilisée."
    reponse: vrai
    explication: "Pratique avant un `apply`."
    phrase: "Vérifier son identité avant d'agir."
---

## Définition

**STS** (Security Token Service) est le service AWS qui **délivre des identifiants temporaires**, notamment quand on endosse un rôle.

## Analogie

Un badge visiteur remis à l'accueil, valable pour la journée.

## En pratique

```bash
aws sts get-caller-identity   # qui suis-je ?
aws sts assume-role \
  --role-arn arn:aws:iam::123456789012:role/deploy \
  --role-session-name ci
```

## Pièges courants

- Oublier le jeton de session.
- Confondre STS, qui délivre, et IAM, qui définit les droits.

## À retenir

- Les identifiants STS expirent.
- Vérifier son identité avant d'agir.
