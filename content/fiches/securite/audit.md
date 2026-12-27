---
mot: AUDIT
titre: "Audit"
niveau: 3
voir_aussi: [LOGS, PENTEST, CNIL, EVIDENCE]
docs:
  - titre: "OWASP – Logging"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
defis:
  - affirmation: "Un journal d'audit peut être modifié par les personnes qu'il surveille."
    reponse: faux
    explication: "Il perdrait toute valeur."
    phrase: "Un journal d'audit doit être protégé contre la modification."
  - affirmation: "Un audit compare la réalité à des règles."
    reponse: vrai
    explication: "Il relève les écarts."
    phrase: "Auditer, c'est vérifier la conformité."
---

## Définition

Un **audit** est une **vérification méthodique** d'un système ou d'une organisation par rapport à des règles. Le **journal d'audit** enregistre **qui a fait quoi et quand**.

## Analogie

Le contrôle d'un comptable : il vérifie les écritures et cherche les pièces justificatives.

## En pratique

```json
{
  "quand": "2026-03-02T10:15:00Z",
  "qui": "user:42",
  "action": "DELETE_USER",
  "cible": "user:57",
  "resultat": "ok"
}
```

## Pièges courants

- Journaliser des mots de passe ou des jetons.
- Ne jamais relire les journaux collectés.

## À retenir

- Un journal d'audit doit être protégé contre la modification.
- Auditer, c'est vérifier la conformité.
- Audit = vérifier par rapport à des règles.
