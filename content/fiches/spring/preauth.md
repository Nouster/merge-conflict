---
mot: PREAUTH
titre: "Pré-authentification"
niveau: 2
voir_aussi: ["LDAP", "OAUTH"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "En pré-authentification, l'identité est vérifiée avant d'atteindre l'application."
    reponse: vrai
    explication: "L'application s'appuie sur une vérification faite en amont."
    phrase: "L'identité vient de l'amont, pas d'un formulaire."
  - affirmation: "La pré-authentification ne demande jamais de vérifier l'identité."
    reponse: faux
    explication: "L'identité doit bien être vérifiée, en amont."
    phrase: "Si l'en-tête peut être forgé par un client, la sécurité tombe."
---

## Définition

Mode où l'**identité** est déjà **vérifiée en amont** (proxy, SSO, certificat) et transmise à l'application, qui l'accepte sans formulaire.

## Analogie

Comme un badge contrôlé à l'entrée de l'immeuble : l'accueil n'a plus à redemander la pièce.

## En Java

```java
RequestHeaderAuthenticationFilter filtre = new RequestHeaderAuthenticationFilter(); // lit l'identité dans un en-tête
```

## Pièges courants

- Si l'en-tête peut être forgé par un client, la sécurité tombe.
- Le proxy doit être le seul à pouvoir écrire cet en-tête.

## À retenir

- L'identité vient de l'amont, pas d'un formulaire.
- Le proxy doit être fiable.
