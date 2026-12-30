---
mot: SCHEMA
titre: "Schéma de validation"
niveau: 3
voir_aussi: [VALIDATE, ALLOWLIST]
docs:
  - titre: "OWASP – Input Validation"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html
defis:
  - affirmation: "Un schéma valide aussi les droits de l'utilisateur."
    reponse: faux
    explication: "Il ne contrôle que la forme des données."
    phrase: "Le schéma vérifie la forme, pas l'autorisation."
  - affirmation: "Un schéma strict peut refuser les champs inconnus."
    reponse: vrai
    explication: "Cela évite les champs injectés."
    phrase: "Un schéma strict rejette l'inattendu."
---

## Définition

Un **schéma** décrit la **forme attendue d'une donnée** : champs, types, tailles. Valider chaque entrée contre lui **rejette l'inattendu** avant qu'il n'atteigne le code.

## Analogie

Un gabarit de bagage cabine : ce qui ne rentre pas reste dehors.

## En pratique

```json
{
  "type": "object",
  "additionalProperties": false,
  "required": ["email"],
  "properties": { "email": { "type": "string", "maxLength": 254 } }
}
```

## Pièges courants

- Accepter les champs en trop.
- Ne pas limiter les longueurs.

## À retenir

- Le schéma vérifie la forme, pas l'autorisation.
- Un schéma strict rejette l'inattendu.
- Forme attendue, écrite une fois.
