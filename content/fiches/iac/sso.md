---
mot: SSO
titre: "SSO"
niveau: 3
voir_aussi: [SCP]
docs:
  - titre: "AWS – IAM Identity Center"
    url: https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html
defis:
  - affirmation: "Le SSO oblige à créer un mot de passe par compte."
    reponse: faux
    explication: "Une seule connexion donne accès aux comptes autorisés."
    phrase: "Recréer des utilisateurs dans chaque compte au lieu de centraliser."
  - affirmation: "`aws sso login` fournit des identifiants temporaires."
    reponse: vrai
    explication: "Ils expirent avec la session."
    phrase: "Pas de clé permanente."
---

## Définition

Le **SSO** est la **connexion unique** : on s'identifie une fois pour accéder à plusieurs comptes. Les accès se gèrent à un seul endroit.

## Analogie

Un badge unique pour tous les bâtiments de l'entreprise.

## En pratique

```bash
aws configure sso            # à faire une fois
aws sso login --profile dev  # ouvre le navigateur
aws s3 ls --profile dev
```

## Pièges courants

- Recréer des utilisateurs dans chaque compte au lieu de centraliser.
- Ne pas protéger ce compte unique par un second facteur.

## À retenir

- Pas de clé permanente.
- Identifiants temporaires.
