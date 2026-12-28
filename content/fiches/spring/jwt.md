---
mot: JWT
titre: "JWT"
niveau: 2
voir_aussi: ["SAML", "REMEMBERME"]
docs:
  - titre: "Spring Framework – The IoC Container"
    url: https://docs.spring.io/spring-framework/reference/core/beans.html
defis:
  - affirmation: "La signature d'un JWT détecte toute modification."
    reponse: vrai
    explication: "Une modification invalide la signature."
    phrase: "Signé, pas forcément chiffré"
  - affirmation: "Le contenu d'un JWT est forcément chiffré."
    reponse: faux
    explication: "Il est seulement signé et souvent lisible."
    phrase: "Signé, pas forcément chiffré"
---

## Définition

Un **JWT** est un jeton signé qui contient les informations de l'utilisateur ; le serveur vérifie la signature sans stocker de session.

## Analogie

Comme un billet nominatif, daté et signé, qu'on peut vérifier à l'entrée.

## En pratique

```json
{
  "sub": "ana",
  "role": "ADMIN",
  "exp": 1767225600
}
```

## Pièges courants

- Y mettre un secret : un JWT est signé, pas chiffré, tout le monde peut le lire.
- Oublier de vérifier la signature : un jeton modifié serait accepté.

## À retenir

- Signé, pas forcément chiffré
- Vérifié sans session côté serveur
