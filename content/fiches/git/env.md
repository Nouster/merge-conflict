---
mot: "ENV"
titre: "Variables d'environnement"
niveau: 2
voir_aussi: [YAML, SET]
docs:
  - titre: "Documentation GitHub – Variables d'environnement"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/variables
defis:
  - affirmation: "Une variable d'étape est visible dans tous les jobs."
    reponse: faux
    explication: "Elle reste dans son étape."
    phrase: "Versionner son fichier `.env`."
  - affirmation: "`.env` reste hors de Git."
    reponse: vrai
    explication: "La portée va du workflow à l'étape."
    phrase: "La portée va du workflow à l'étape."
---

## Définition

**`env`** définit des **variables** disponibles pour un workflow, un job ou une étape.

## Analogie

Le tableau de consignes d'une pièce.

## En pratique

```bash
cat .env
echo ".env" >> .gitignore
```

## Pièges courants

- Versionner son fichier `.env`.
- Mettre un secret en clair sous `env:`.

## À retenir

- La portée va du workflow à l'étape.
- Les secrets viennent de `secrets`.
