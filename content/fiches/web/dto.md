---
mot: DTO
titre: "Objet de transfert (DTO)"
niveau: 2
voir_aussi: [FIELDS, CONTRACT]
docs:
  - titre: "MDN – Glossaire : API"
    url: https://developer.mozilla.org/en-US/docs/Glossary/API
defis:
  - affirmation: "Exposer l'entité de base telle quelle peut faire fuiter sa structure interne."
    reponse: vrai
    explication: "Un DTO sépare la forme transportée de la forme stockée."
    phrase: "Exposer directement l'entité de base au lieu d'un DTO : la structure interne fuite."
  - affirmation: "Un DTO doit contenir la logique métier du service."
    reponse: faux
    explication: "Un DTO ne transporte que des données, sans comportement métier."
    phrase: "Ajouter de la logique métier dans un DTO : il ne doit transporter que des données."
---

## Définition

Un **DTO** (Data Transfer Object) est un objet simple qui transporte des données entre couches ou sur le réseau, sans logique métier. Il découple la forme de la réponse de celle de l'entité stockée.

## Analogie

Une enveloppe préparée pour l'envoi : elle contient le courrier, mais ne le rédige pas.

## En pratique

```javascript
class UtilisateurDto {
  constructor(id, nom) {
    this.id = id;
    this.nom = nom;
  }
}
```

## Pièges courants

- Ajouter de la logique métier dans un DTO : il ne doit transporter que des données.
- Exposer directement l'entité de base au lieu d'un DTO : la structure interne fuite.

## À retenir

- Un DTO transporte des données, il ne décide rien.
- Il découple la réponse de la base de données.
