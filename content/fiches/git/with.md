---
mot: "WITH"
titre: "Clé with"
niveau: 3
voir_aussi: [USES, INPUTS]
docs:
  - titre: "Documentation GitHub – Clé with"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
defis:
  - affirmation: "`with` définit des variables d'environnement."
    reponse: faux
    explication: "C'est `env`."
    phrase: "Faire une faute dans le nom d'un paramètre."
  - affirmation: "Les valeurs par défaut s'appliquent sinon."
    reponse: vrai
    explication: "Elle accompagne `uses`."
    phrase: "Elle accompagne `uses`."
---

## Définition

La clé **`with`** **passe des paramètres** à une action.

## Analogie

Les options précisées à la commande.

## En pratique

```bash
cat .github/workflows/ci.yml
```

## Pièges courants

- Faire une faute dans le nom d'un paramètre.
- Mettre un secret en clair sous `with`.

## À retenir

- Elle accompagne `uses`.
- Les noms viennent de l'action.
