---
mot: ISSUER
titre: Émetteur (issuer)
niveau: 2
voir_aussi: [JWT, AUDIENCE, CERT]
docs:
  - titre: RFC 7519 – JSON Web Token
    url: https://www.rfc-editor.org/rfc/rfc7519
defis:
  - affirmation: "Une signature valide rend inutile le contrôle de l'émetteur."
    reponse: faux
    explication: "La clé doit appartenir à un émetteur attendu."
    phrase: "On vérifie la signature et l'émetteur."
  - affirmation: "Le champ iss identifie qui a produit le jeton."
    reponse: vrai
    explication: "C'est sa définition."
    phrase: "iss désigne l'émetteur du jeton."
---

## Définition

L'**issuer** est **l'entité qui a délivré** un jeton ou un certificat. La confiance repose sur lui : on n'accepte que les émetteurs explicitement connus.

## Analogie

Un diplôme ne vaut que par l'école qui le signe : on vérifie que l'école est reconnue.

## En pratique

```yaml
spring:
  security:
    oauth2:
      resourceserver:
        jwt:
          issuer-uri: https://auth.example.com/realms/app
```

## Pièges courants

- Aller chercher la clé à l'adresse indiquée par un jeton non vérifié.

## À retenir

- On vérifie la signature et l'émetteur.
- iss désigne l'émetteur du jeton.
- iss : qui a émis.
- Liste fermée d'émetteurs de confiance.
