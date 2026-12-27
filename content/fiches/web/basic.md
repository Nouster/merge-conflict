---
mot: BASIC
titre: "Authentification Basic"
niveau: 2
voir_aussi: [REALM, GRANT]
docs:
  - titre: "MDN – En-tête Authorization"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Authorization
defis:
  - affirmation: "Sans HTTPS, les identifiants envoyés en Basic peuvent être lus sur le réseau."
    reponse: vrai
    explication: "Le schéma Basic n'est qu'un encodage : sans chiffrement, rien ne protège le trafic."
    phrase: "Utiliser Basic sans HTTPS : les identifiants circulent en clair sur le réseau."
  - affirmation: "Le base64 chiffre le mot de passe, il est donc sûr sans HTTPS."
    reponse: faux
    explication: "Le base64 est un encodage réversible, pas un chiffrement."
    phrase: "Croire que base64 protège le mot de passe : c'est un simple encodage, lisible par tous."
---

## Définition

L'authentification **Basic** envoie l'identifiant et le mot de passe, séparés par deux-points puis encodés en base64, dans l'en-tête Authorization. Elle est simple, mais n'est acceptable qu'avec HTTPS.

## Analogie

Une carte de visite glissée dans une enveloppe transparente : n'importe qui peut la lire en chemin.

## En pratique

```http
GET /profil HTTP/1.1
Host: exemple.fr
Authorization: Basic YWRhOnNlY3JldA==
```

## Pièges courants

- Croire que base64 protège le mot de passe : c'est un simple encodage, lisible par tous.
- Utiliser Basic sans HTTPS : les identifiants circulent en clair sur le réseau.

## À retenir

- Basic = identifiant:mot de passe en base64, dans Authorization.
- base64 n'est pas un chiffrement.
