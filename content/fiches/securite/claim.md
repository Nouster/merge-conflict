---
mot: CLAIM
titre: Claim
niveau: 3
voir_aussi: [JWT, SCOPE]
docs:
  - titre: IANA – JSON Web Token Claims
    url: https://www.iana.org/assignments/jwt/jwt.xhtml
defis:
  - affirmation: "Un serveur peut utiliser un JWT sans vérifier son claim exp."
    reponse: faux
    explication: "Un jeton expiré resterait alors valable pour toujours."
    phrase: "Ne pas vérifier `exp` ou `aud` : un jeton expiré, ou fait pour un autre service, serait accepté."
  - affirmation: "Les claims d'un JWT sont lisibles par tous."
    reponse: vrai
    explication: "Le contenu est encodé, pas chiffré."
    phrase: "Lisibles par tous : rien de secret dedans."
---

## Définition

Un **claim** est une **information portée par un jeton** JWT, sous forme de paire clé-valeur : `sub` (qui), `exp` (date d'expiration), `iat` (date d'émission), `aud` (pour quel service), et des claims propres à l'application comme `role`. Le serveur doit vérifier ceux qui comptent.

## Analogie

Les mentions d'un passeport : nom, date d'expiration, pays de délivrance. On les lit et on les contrôle avant de laisser passer.

## En pratique

```json
{
  "sub": "42",
  "aud": "api.exemple.fr",
  "iat": 1767222000,
  "exp": 1767225600,
  "role": "editeur"
}
```

## Pièges courants

- Ne pas vérifier `exp` ou `aud` : un jeton expiré, ou fait pour un autre service, serait accepté.
- Y mettre des informations sensibles : tout le monde peut les lire.

## À retenir

- Des paires clé-valeur dans le jeton.
- Lisibles par tous : rien de secret dedans.
- Vérifier au moins `exp` et `aud`.
