---
mot: MAPPING
titre: "Mapping"
niveau: 3
voir_aussi: [STUB, REQUEST, RESPONSE, ROUTE]
docs:
  - titre: "WireMock – Stubbing"
    url: https://wiremock.org/docs/stubbing/
defis:
  - affirmation: "WireMock peut charger ses règles depuis des fichiers JSON."
    reponse: vrai
    explication: "Ils sont rangés dans le dossier `mappings`."
    phrase: "WireMock lit les fichiers du dossier `mappings`."
  - affirmation: "Les règles se réinitialisent toujours seules entre deux tests."
    reponse: faux
    explication: "Cela dépend de la configuration : il faut y veiller."
    phrase: "Oublier de réinitialiser les règles entre deux tests."
---

## Définition

Un **mapping** est une **règle de correspondance entre une entrée et une sortie**. Dans WireMock, il associe une requête attendue à la réponse simulée.

## Analogie

Le standard téléphonique : tel numéro demandé renvoie vers tel poste.

## En pratique

```json
{
  "request": { "method": "GET", "url": "/users/1" },
  "response": { "status": 200, "body": "Ada" }
}
```

## Pièges courants

- Écrire un critère si large qu'il capture des requêtes imprévues.
- Oublier de réinitialiser les règles entre deux tests.

## À retenir

- WireMock lit les fichiers du dossier `mappings`.
- MapStruct utilise `@Mapping` pour relier des champs.
