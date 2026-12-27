---
mot: "SSO"
titre: "Connexion unique"
niveau: 2
voir_aussi: [PAT, OAUTH]
docs:
  - titre: "Documentation GitHub – Connexion unique"
    url: https://docs.github.com/en/authentication/authenticating-with-single-sign-on/about-authentication-with-single-sign-on
defis:
  - affirmation: "Avec le SSO, les jetons deviennent inutiles."
    reponse: faux
    explication: "Git en a toujours besoin, autorisés."
    phrase: "Oublier d'autoriser son jeton pour l'organisation."
  - affirmation: "Retirer un compte de l'annuaire coupe son accès."
    reponse: vrai
    explication: "Un jeton doit parfois être autorisé."
    phrase: "Un jeton doit parfois être autorisé."
---

## Définition

Le **SSO** permet d'accéder aux outils de l'entreprise avec **une seule identité**.

## Analogie

Un badge unique pour toutes les portes.

## En pratique

```bash
gh auth refresh
ssh -T git@github.com
```

## Pièges courants

- Oublier d'autoriser son jeton pour l'organisation.
- Croire que le SSO remplace toute autre protection.

## À retenir

- Un jeton doit parfois être autorisé.
- L'annuaire de l'entreprise gère les accès.
