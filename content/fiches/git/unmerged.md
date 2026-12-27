---
mot: "UNMERGED"
titre: "Chemin non fusionné"
niveau: 2
voir_aussi: [ABORT, MERGE]
docs:
  - titre: "Documentation Git – Chemin non fusionné"
    url: https://git-scm.com/docs/git-status
defis:
  - affirmation: "On peut valider un commit avec un conflit non réglé."
    reponse: faux
    explication: "Git le refuse."
    phrase: "Valider sans avoir retiré les marqueurs de conflit."
  - affirmation: "`git status` les liste à part."
    reponse: vrai
    explication: "`git add` marque un conflit comme réglé."
    phrase: "`git add` marque un conflit comme réglé."
---

## Définition

Un chemin **unmerged** est un fichier dont le **conflit n'est pas encore réglé**.

## Analogie

Un dossier en attente sur le bureau, que personne n'a encore tranché.

## En pratique

```bash
git status
git ls-files -u
```

## Pièges courants

- Valider sans avoir retiré les marqueurs de conflit.
- Faire `git add` avant d'avoir relu le fichier.

## À retenir

- `git add` marque un conflit comme réglé.
- Git refuse le commit tant qu'il en reste.
