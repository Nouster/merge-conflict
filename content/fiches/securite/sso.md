---
mot: SSO
titre: SSO
niveau: 1
voir_aussi: [MFA, JETON, AUTHENTIFIER]
docs:
  - titre: OWASP – Authentication Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
defis:
  - affirmation: "Avec le SSO, chaque application stocke ton mot de passe."
    reponse: faux
    explication: "Seul le fournisseur d'identité le voit ; les applications reçoivent une preuve."
    phrase: "Croire que chaque application garde ton mot de passe : seul le fournisseur d'identité le voit."
  - affirmation: "Le SSO rend la MFA du compte central d'autant plus importante."
    reponse: vrai
    explication: "Un seul compte volé ouvre toutes les applications."
    phrase: "Oublier qu'il concentre le risque : un compte central volé ouvre toutes les portes, d'où la MFA."
---

## Définition

Le **SSO** (Single Sign-On, authentification unique) permet de **se connecter une seule fois** auprès d'un fournisseur d'identité pour accéder à plusieurs applications. Les applications ne voient jamais le mot de passe : elles reçoivent une preuve de connexion.

## Analogie

Le bracelet d'un festival : contrôlé une fois à l'entrée, il ouvre toutes les scènes.

## En pratique

```http
GET /connexion HTTP/1.1
Host: appli.exemple.fr

HTTP/1.1 302 Found
Location: https://identite.exemple.fr/authorize?client_id=appli&response_type=code
```

## Pièges courants

- Oublier qu'il concentre le risque : un compte central volé ouvre toutes les portes, d'où la MFA.
- Croire que chaque application garde ton mot de passe : seul le fournisseur d'identité le voit.

## À retenir

- Une connexion, plusieurs applications.
- Protéger le compte central avec la MFA.
