---
mot: SCHEMA
titre: SCHEMA
niveau: 1
voir_aussi: [PARSER, OBJECT]
docs:
  - titre: "MDN – Glossaire : JSON"
    url: https://developer.mozilla.org/en-US/docs/Glossary/JSON
defis:
  - affirmation: "Un schéma JSON est lui-même écrit en JSON."
    reponse: vrai
    explication: "Le vocabulaire de JSON Schema est un objet JSON, lisible et validable comme les données."
    phrase: "Un schéma JSON est lui-même écrit en JSON."
  - affirmation: "Un schéma contient les valeurs réelles du document."
    reponse: faux
    explication: "Il décrit les règles ; les valeurs vivent dans les données."
    phrase: "Confondre le schéma avec les données : il décrit la forme, il ne contient pas les valeurs."
---

## Définition

Un **schéma** décrit la forme attendue d'un document : quels champs existent, leur type et ce qui est obligatoire. Il ne contient pas les données, seulement leur règle.

## Analogie

Comme le plan d'un formulaire vide : il dit où va chaque information, sans la remplir.

## En pratique

```json
{
  "type": "object",
  "properties": { "nom": { "type": "string" } },
  "required": ["nom"]
}
```

## Pièges courants

- Confondre le schéma avec les données : il décrit la forme, il ne contient pas les valeurs.
- Croire qu'un schéma est vérifié tout seul : il faut un validateur qui le lit.

## À retenir

- Un schéma décrit la forme attendue : champs, types, obligations.
- Un schéma JSON est lui-même écrit en JSON.
