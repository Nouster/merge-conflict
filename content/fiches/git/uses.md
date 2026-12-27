---
mot: "USES"
titre: "Clé uses"
niveau: 3
voir_aussi: [WITH, NEEDS]
docs:
  - titre: "Documentation GitHub – Clé uses"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
defis:
  - affirmation: "`uses` exécute des commandes shell."
    reponse: faux
    explication: "C'est `run`."
    phrase: "Viser `@main` d'une action tierce."
  - affirmation: "Un chemin local est possible."
    reponse: vrai
    explication: "Elle référence une version."
    phrase: "Elle référence une version."
---

## Définition

La clé **`uses`** **appelle une action** ou un workflow réutilisable.

## Analogie

Faire appel à un prestataire.

## En pratique

```bash
grep -r "uses:" .github/workflows
```

## Pièges courants

- Viser `@main` d'une action tierce.
- Confondre `uses` et `run`.

## À retenir

- Elle référence une version.
- Un SHA complet est le plus sûr.
