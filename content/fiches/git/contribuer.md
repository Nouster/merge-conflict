---
mot: "CONTRIBUER"
titre: "Contribuer à un projet"
niveau: 1
voir_aussi: ["MEMBRE", "ISSUE"]
docs:
  - titre: "Documentation GitHub – Contribuer à un projet"
    url: https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project
defis:
  - affirmation: "Il faut un droit d'écriture pour contribuer."
    reponse: faux
    explication: "Un fork permet de proposer sans ce droit."
    phrase: "Envoyer un gros changement sans en avoir parlé dans un ticket."
  - affirmation: "Un signalement de bug est aussi une contribution."
    reponse: vrai
    explication: "Contribuer passe par une proposition relue."
    phrase: "Contribuer passe par une proposition relue."
---

## Définition

**Contribuer**, c'est **proposer un changement à un projet**, même sans droit d'écriture : on travaille sur une copie puis on demande la fusion.

## Analogie

Suggérer une recette à un restaurant : le chef décide de l'ajouter à la carte.

## En pratique

```bash
gh repo fork proprietaire/projet --clone
git switch -c ma-correction
gh pr create
```

## Pièges courants

- Envoyer un gros changement sans en avoir parlé dans un ticket.
- Ignorer le fichier `CONTRIBUTING.md`.

## À retenir

- Contribuer passe par une proposition relue.
- `CONTRIBUTING.md` explique les règles du projet.
