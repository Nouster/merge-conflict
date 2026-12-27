---
mot: PRETTIER
titre: "Prettier"
niveau: 3
voir_aussi: [LINT, FORMAT, STYLE]
docs:
  - titre: "Prettier – CLI"
    url: https://prettier.io/docs/cli
defis:
  - affirmation: "En CI, on lance Prettier avec `--check` plutôt qu'avec `--write`."
    reponse: vrai
    explication: "La CI vérifie sans modifier."
    phrase: "Utiliser `--write` en CI : le build passe et le dépôt reste mal formaté."
  - affirmation: "Prettier détecte les variables inutilisées."
    reponse: faux
    explication: "C'est le travail du linter."
    phrase: "Prettier s'occupe de la forme, le linter de la qualité."
---

## Définition

**Prettier** est un **formateur de code automatique** : il réécrit la mise en forme selon ses règles. En CI, `--check` signale les fichiers non formatés sans les modifier.

## Analogie

Une machine à plier le linge : tout sort plié pareil, sans débat.

## En pratique

```bash
# En local : reformater
npx prettier --write .

# En CI : vérifier seulement, code de sortie non nul si écart
npx prettier --check .
```

## Pièges courants

- Utiliser `--write` en CI : le build passe et le dépôt reste mal formaté.
- Confondre formateur et linter : Prettier ne cherche pas les bugs.

## À retenir

- `--check` vérifie, `--write` corrige.
- Prettier s'occupe de la forme, le linter de la qualité.
