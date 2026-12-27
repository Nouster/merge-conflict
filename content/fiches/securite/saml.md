---
mot: SAML
titre: "SAML"
niveau: 3
voir_aussi: [SSO, OIDC, SIGNATURE]
docs:
  - titre: "OWASP – SAML Security"
    url: https://cheatsheetseries.owasp.org/cheatsheets/SAML_Security_Cheat_Sheet.html
defis:
  - affirmation: "SAML échange principalement des jetons JSON."
    reponse: faux
    explication: "Il échange des assertions XML."
    phrase: "SAML repose sur du XML signé."
  - affirmation: "SAML permet le SSO en entreprise."
    reponse: vrai
    explication: "Un fournisseur d'identité atteste de la connexion."
    phrase: "SAML relie fournisseur d'identité et application."
---

## Définition

**SAML** est un standard de **connexion unique (SSO)** : un **fournisseur d'identité** envoie à l'application une **assertion XML signée** qui dit qui est l'utilisateur.

## Analogie

Une lettre de recommandation cachetée par votre entreprise, présentée à l'accueil d'un partenaire.

## En pratique

```bash
# décoder une réponse SAML reçue en base64 (liaison POST) pour la lire
echo "$SAML_RESPONSE" | base64 -d | xmllint --format -
```

## Pièges courants

- Vérifier la signature d'un élément mais lire l'identité dans un autre.
- Ne pas contrôler l'audience ni l'expiration.

## À retenir

- SAML repose sur du XML signé.
- SAML relie fournisseur d'identité et application.
- Assertion XML signée.
