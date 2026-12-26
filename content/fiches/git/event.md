---
mot: "EVENT"
titre: "Événement déclencheur"
niveau: 1
voir_aussi: ["TRIGGER", "WORKFLOW"]
docs:
  - titre: "Documentation GitHub – Événement déclencheur"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows
defis:
  - affirmation: "Un événement est un fichier YAML séparé."
    reponse: faux
    explication: "Il est déclaré dans le workflow."
    phrase: "Déclencher sur tous les événements sans raison."
  - affirmation: "`push` est un événement courant."
    reponse: vrai
    explication: "`on:` liste les événements."
    phrase: "`on:` liste les événements."
---

## Définition

Un **événement** (`push`, `pull_request`, horaire) **déclenche un workflow**.

## Analogie

La sonnette qui fait lever quelqu'un.

## En pratique

```bash
echo "on: [push, pull_request]"
gh run list
```

## Pièges courants

- Déclencher sur tous les événements sans raison.
- Oublier l'événement manuel pour les tests.

## À retenir

- `on:` liste les événements.
- Un workflow peut en avoir plusieurs.
