---
mot: "PATH"
titre: "Chemin et PATH"
niveau: 3
voir_aussi: [EOF, CACHE]
docs:
  - titre: "Documentation GitHub – Chemin et PATH"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands
defis:
  - affirmation: "Écrire dans GITHUB_PATH change l'étape en cours."
    reponse: faux
    explication: "Seulement les suivantes."
    phrase: "Écraser le PATH au lieu de le compléter."
  - affirmation: "`git log -- chemin` filtre."
    reponse: vrai
    explication: "`GITHUB_PATH` vaut pour les étapes suivantes."
    phrase: "`GITHUB_PATH` vaut pour les étapes suivantes."
---

## Définition

**PATH** liste les dossiers où **chercher les programmes** ; `path` désigne un emplacement.

## Analogie

L'itinéraire de recherche d'un outil.

## En pratique

```bash
echo "$HOME/bin" >> "$GITHUB_PATH"
```

## Pièges courants

- Écraser le PATH au lieu de le compléter.
- Oublier les guillemets sur un chemin avec espaces.

## À retenir

- `GITHUB_PATH` vaut pour les étapes suivantes.
- `--` sépare les chemins des révisions.
