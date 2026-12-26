---
mot: "CREATE"
titre: "git switch --create"
niveau: 1
voir_aussi: ["SWITCH", "BRANCHE"]
docs:
  - titre: "Documentation Git – git switch --create"
    url: https://git-scm.com/docs/git-switch
defis:
  - affirmation: "`git switch --create` supprime la branche courante."
    reponse: faux
    explication: "La branche de départ est conservée."
    phrase: "Oublier `--create` pour une branche qui n'existe pas : Git répond par une erreur."
  - affirmation: "`-c` est la forme courte de `--create`."
    reponse: vrai
    explication: "`--create` crée puis bascule."
    phrase: "`--create` crée puis bascule."
---

## Définition

**`git switch --create`** (ou `-c`) **crée une branche et s'y place** en une seule commande.

## Analogie

Ouvrir un nouveau cahier et commencer aussitôt à y écrire.

## En pratique

```bash
git switch --create panier
git switch -c essai
```

## Pièges courants

- Oublier `--create` pour une branche qui n'existe pas : Git répond par une erreur.
- Créer la branche depuis une mauvaise branche de départ.

## À retenir

- `--create` crée puis bascule.
- La nouvelle branche part du commit courant.
