---
mot: "AUDIT"
titre: "Journal d'audit"
niveau: 2
voir_aussi: [SECURITY, ROLE]
docs:
  - titre: "Documentation GitHub – Journal d'audit"
    url: https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization
defis:
  - affirmation: "Le journal d'audit annule les actions dangereuses."
    reponse: faux
    explication: "Il les enregistre seulement."
    phrase: "Ne le consulter qu'après l'incident."
  - affirmation: "Les changements de droits y figurent."
    reponse: vrai
    explication: "Le journal note les actions."
    phrase: "Le journal note les actions."
---

## Définition

Un **audit** passe au crible les actions et les réglages ; le journal d'audit note **qui a fait quoi**.

## Analogie

Le registre des entrées d'un bâtiment.

## En pratique

```bash
gh api orgs/exemple/audit-log
```

## Pièges courants

- Ne le consulter qu'après l'incident.
- Croire qu'il empêche les erreurs.

## À retenir

- Le journal note les actions.
- Il aide à comprendre un incident.
