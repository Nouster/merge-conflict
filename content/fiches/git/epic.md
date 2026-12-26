---
mot: "EPIC"
titre: "Epic"
niveau: 1
voir_aussi: ["ISSUE", "MILESTONE"]
docs:
  - titre: "Documentation GitLab – Epic"
    url: https://docs.gitlab.com/user/group/epics/
defis:
  - affirmation: "Un epic est un commit géant."
    reponse: faux
    explication: "C'est un regroupement de tickets."
    phrase: "Créer des epics sans les découper en tickets."
  - affirmation: "GitLab propose les epics."
    reponse: vrai
    explication: "Un epic regroupe des tickets."
    phrase: "Un epic regroupe des tickets."
---

## Définition

Un **epic** regroupe **plusieurs tickets liés** à un même grand objectif.

## Analogie

Un chantier découpé en tâches.

## En pratique

```bash
gh issue list --label epic
glab issue list --milestone v2
```

## Pièges courants

- Créer des epics sans les découper en tickets.
- Confondre epic et jalon daté.

## À retenir

- Un epic regroupe des tickets.
- Il suit un grand objectif.
