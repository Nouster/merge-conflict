---
mot: CRUD
titre: CRUD
niveau: 2
voir_aussi: [PUT, PATCH, DELETE, RESSOURCE]
docs:
  - titre: MDN – CRUD (glossaire)
    url: https://developer.mozilla.org/fr/docs/Glossary/CRUD
defis:
  - affirmation: "Toute API REST se résume à du CRUD."
    reponse: faux
    explication: "Des actions métier comme « payer une commande » ne sont pas de simples mises à jour."
    phrase: "Croire que toute API se résume à du CRUD : « payer une commande » est une action métier, pas une simple mise à jour."
  - affirmation: "En REST, on crée en général une ressource avec POST sur sa collection."
    reponse: vrai
    explication: "Le serveur choisit alors l'identifiant."
    phrase: "Associer Create à PUT par réflexe : en REST, on crée en général avec POST sur la collection."
---

## Définition

**CRUD** résume les quatre opérations de base sur des données : **C**reate, **R**ead, **U**pdate, **D**elete. Une API REST les fait correspondre aux méthodes HTTP : POST, GET, PUT ou PATCH, DELETE.

## Analogie

Un carnet d'adresses : ajouter un contact, le consulter, corriger son numéro, le supprimer.

## En pratique

```json
{
  "Create": "POST /contacts",
  "Read": "GET /contacts/12",
  "Update": "PATCH /contacts/12",
  "Delete": "DELETE /contacts/12"
}
```

## Pièges courants

- Croire que toute API se résume à du CRUD : « payer une commande » est une action métier, pas une simple mise à jour.
- Associer Create à PUT par réflexe : en REST, on crée en général avec POST sur la collection.

## À retenir

- Créer, lire, modifier, supprimer.
- POST, GET, PUT ou PATCH, DELETE.
