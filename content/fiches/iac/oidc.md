---
mot: OIDC
titre: OIDC
niveau: 3
voir_aussi: [ASSUMEROLE, IAM, VAULT]
docs:
  - titre: GitHub – Durcissement avec OpenID Connect
    url: https://docs.github.com/fr/actions/security-for-github-actions/security-hardening-your-deployments/about-security-hardening-with-openid-connect
defis:
  - affirmation: "Avec OIDC, on stocke une clé d'accès cloud permanente dans la CI."
    reponse: faux
    explication: "On obtient un jeton court."
    phrase: "Accepter les jetons de toutes les branches et de tous les dépôts."
  - affirmation: "Le rôle cloud peut n'accepter que les jetons d'une branche précise."
    reponse: vrai
    explication: "Par exemple main."
    phrase: "Le rôle peut filtrer la branche ou le dépôt."
---

## Définition

**OIDC** (OpenID Connect) permet à un pipeline d'obtenir un **jeton d'identité** que le cloud échange contre des **identifiants temporaires**. Plus aucune clé permanente n'est stockée dans la CI, et le rôle peut n'accepter que certaines branches.

## Analogie

Un badge visiteur imprimé à l'accueil, valable une heure, au lieu d'un double des clés.

## En pratique

```yaml
permissions:
  id-token: write
  contents: read
steps:
  - uses: aws-actions/configure-aws-credentials@v4
    with:
      role-to-assume: arn:aws:iam::123456789012:role/ci-deploiement
      aws-region: eu-west-3
```

## Pièges courants

- Accepter les jetons de toutes les branches et de tous les dépôts.
- Garder les anciennes clés permanentes « au cas où ».

## À retenir

- OIDC remplace les clés permanentes par des jetons courts.
- Le rôle peut filtrer la branche ou le dépôt.
