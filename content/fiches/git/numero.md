---
mot: "NUMERO"
titre: "Numéro de ticket"
niveau: 1
voir_aussi: ["ISSUE"]
docs:
  - titre: "Documentation GitLab – Numéro de ticket"
    url: https://docs.gitlab.com/user/markdown/
defis:
  - affirmation: "Les numéros recommencent à 1 chaque mois."
    reponse: faux
    explication: "Ils croissent dans chaque dépôt."
    phrase: "Écrire un numéro au hasard : le lien pointe ailleurs."
  - affirmation: "GitHub partage la numérotation entre issues et pull requests."
    reponse: vrai
    explication: "`#42` crée un lien vers le ticket 42."
    phrase: "`#42` crée un lien vers le ticket 42."
---

## Définition

Le **numéro** qui suit `#` **relie automatiquement** un texte au ticket ou à la demande de fusion.

## Analogie

Le numéro de dossier qu'on cite dans un courrier.

## En pratique

```bash
git commit -m "Corrige le total (#42)"
gh issue view 42
```

## Pièges courants

- Écrire un numéro au hasard : le lien pointe ailleurs.
- Oublier le `#` devant le numéro.

## À retenir

- `#42` crée un lien vers le ticket 42.
- `Closes #42` le ferme à la fusion.
