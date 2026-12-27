---
mot: SAML
titre: SAML
niveau: 3
voir_aussi: [OIDC, IAM]
docs:
  - titre: Documentation AWS – Fédération SAML 2.0
    url: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_saml.html
defis:
  - affirmation: "SAML échange des jetons JSON."
    reponse: faux
    explication: "SAML repose sur des assertions XML ; les jetons JSON sont ceux d'OIDC."
    phrase: "Le confondre avec OIDC : SAML est en XML, OIDC en JSON."
  - affirmation: "SAML permet de se connecter avec l'annuaire de l'entreprise."
    reponse: vrai
    explication: "Le fournisseur d'identité atteste qui est l'utilisateur."
    phrase: "Un annuaire, plusieurs services."
---

## Définition

**SAML** est une norme de **fédération d'identité** : un fournisseur d'identité **atteste** qui tu es par une **assertion XML** signée.

## Analogie

Un passeport : un autre pays fait confiance à celui qui l'a délivré.

## En pratique

```hcl
resource "aws_iam_saml_provider" "annuaire" {
  name                   = "annuaire"
  saml_metadata_document = file("metadata.xml")
}
```

## Pièges courants

- Le confondre avec OIDC : SAML est en XML, OIDC en JSON.
- Laisser expirer le certificat des métadonnées : plus personne ne se connecte.

## À retenir

- Un annuaire, plusieurs services.
- Surtout pour les connexions humaines.
