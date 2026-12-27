---
mot: BASIC
titre: "Authentification Basic"
niveau: 2
voir_aussi: ["OIDC", "PERSISTENCE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Sans HTTPS, les identifiants Basic peuvent être lus sur le réseau."
    reponse: vrai
    explication: "Base64 est un encodage réversible, pas une protection."
    phrase: "Les identifiants sont renvoyés à chaque requête."
  - affirmation: "Basic Auth chiffre le mot de passe avec une clé secrète."
    reponse: faux
    explication: "Il est seulement encodé en Base64, de façon réversible."
    phrase: "Encoder en Base64 n'est pas chiffrer."
---

## Définition

Authentification HTTP où les identifiants sont envoyés **à chaque requête** dans l'en-tête `Authorization`, **encodés** et non chiffrés.

## Analogie

Comme écrire son code sur une carte postale : lisible par qui la transporte.

## En pratique

```http
GET /admin HTTP/1.1
Authorization: Basic YWxpY2U6c2VjcmV0 # identifiants encodés en Base64
```

## Pièges courants

- Encoder en Base64 n'est pas chiffrer.
- Sans HTTPS, les identifiants circulent en clair.

## À retenir

- Les identifiants sont renvoyés à chaque requête.
- Toujours couplé à HTTPS en production.
