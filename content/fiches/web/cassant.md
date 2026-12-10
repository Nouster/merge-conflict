---
mot: CASSANT
titre: Changement cassant
niveau: 2
voir_aussi: [COMPATIBLE, VERSIONING, DEPRECIE]
docs:
  - titre: Microsoft – Versionner une API
    url: https://learn.microsoft.com/fr-fr/azure/architecture/best-practices/api-design#implement-versioning
defis:
  - affirmation: "Changer le type d'un champ n'est pas cassant."
    reponse: faux
    explication: "`\"42\"` au lieu de `42` casse des clients."
    phrase: "Changer le type ou le nom d'un champ casse des clients."
  - affirmation: "Un changement cassant demande une nouvelle version de l'API."
    reponse: vrai
    explication: "Ou une longue transition."
    phrase: "Un changement cassant passe par une nouvelle version."
---

## Définition

Un changement **cassant** oblige les clients à **modifier leur code** : renommer ou supprimer un champ, changer son type, rendre obligatoire un paramètre. On le réserve à une **nouvelle version** de l'API, en laissant l'ancienne vivre le temps de la migration.

## Analogie

Changer la forme des prises électriques : tous les appareils doivent changer de câble.

## En pratique

```json
{ "id": 42, "title": "Dune" }
```

## Pièges courants

- Renommer `titre` en `title` dans la version en cours.
- Supprimer l'ancienne version le jour où la nouvelle sort.

## À retenir

- Changer le type ou le nom d'un champ casse des clients.
- Un changement cassant passe par une nouvelle version.
