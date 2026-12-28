---
mot: SAML
titre: "SAML"
niveau: 2
voir_aussi: ["JWT", "REMEMBERME"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "SAML repose sur du XML."
    reponse: vrai
    explication: "Les assertions sont en XML."
    phrase: "XML + assertions signées"
  - affirmation: "SAML utilise des JSON Web Tokens."
    reponse: faux
    explication: "Il utilise des assertions XML, pas des JWT."
    phrase: "Le croire en JSON : ses messages sont en XML."
---

## Définition

**SAML** est un standard XML où un fournisseur d'identité confirme l'identité de l'utilisateur à l'application par une assertion signée.

## Analogie

Comme une carte d'identité officielle délivrée par un organisme auquel l'application fait confiance.

## En pratique

```xml
<Assertion xmlns="urn:oasis:names:tc:SAML:2.0:assertion" Version="2.0">
  <!-- identité signée émise par l'IdP -->
</Assertion>
```

## Pièges courants

- Le croire en JSON : ses messages sont en XML.
- Le confondre avec OAuth2 : SAML sert d'abord à prouver l'identité.

## À retenir

- XML + assertions signées
- Fréquent en entreprise (SSO)
