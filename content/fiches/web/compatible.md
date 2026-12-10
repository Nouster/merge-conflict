---
mot: COMPATIBLE
titre: Changement compatible
niveau: 2
voir_aussi: [VERSIONING, CASSANT, DEPRECIE]
docs:
  - titre: Microsoft – Versionner une API
    url: https://learn.microsoft.com/fr-fr/azure/architecture/best-practices/api-design#implement-versioning
defis:
  - affirmation: "Renommer un champ est compatible si on prévient."
    reponse: faux
    explication: "Les anciens clients cassent quand même."
    phrase: "Renommer ou supprimer un champ casse les anciens clients."
  - affirmation: "Ajouter un champ facultatif est compatible."
    reponse: vrai
    explication: "Les anciens clients l'ignorent."
    phrase: "Ajouter un champ facultatif est compatible."
---

## Définition

Un changement est **compatible** quand les **clients existants** continuent de marcher sans rien modifier : ajouter un champ facultatif, une nouvelle adresse, une valeur par défaut. Renommer ou supprimer un champ ne l'est pas.

## Analogie

Ajouter une prise dans une pièce : rien ne change pour les appareils déjà branchés.

## En pratique

```json
{ "id": 42, "titre": "Dune", "isbn": "978-2266320481" }
```

## Pièges courants

- Croire qu'ajouter un champ **obligatoire** en entrée est compatible.
- Renommer un champ « pour faire propre » sans nouvelle version.

## À retenir

- Ajouter un champ facultatif est compatible.
- Renommer ou supprimer un champ casse les anciens clients.
