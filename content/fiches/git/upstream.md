---
mot: UPSTREAM
titre: Upstream (branche suivie)
niveau: 2
voir_aussi: [REMOTE, ORIGIN, PUSH, PULL]
docs:
  - titre: Documentation Git – git branch
    url: https://git-scm.com/docs/git-branch
defis:
  - affirmation: "« ahead by 1 » est calculé en temps réel avec le serveur."
    reponse: faux
    explication: "Le compte vient du dernier `fetch`."
    phrase: "Croire que « ahead by 1 » est à jour en temps réel : le compte vient du dernier `fetch`."
  - affirmation: "`git push -u` au premier push définit la branche suivie."
    reponse: vrai
    explication: "Ensuite, `git push` suffit."
    phrase: "`-u` au premier push la définit."
---

## Définition

La branche **upstream** d'une branche locale est la branche distante qu'elle **suit**, par exemple `origin/feat/panier`. Une fois définie, `git push` et `git pull` sans argument la visent, et `git status` dit combien de commits on a d'avance ou de retard.

## Analogie

Un abonnement : une fois l'adresse de livraison enregistrée, on n'a plus besoin de la redonner à chaque commande.

## En pratique

```bash
git push -u origin feat/panier   # pousse et définit l'upstream
git status        # Your branch is ahead of 'origin/feat/panier' by 1 commit.
git branch -vv    # chaque branche locale et sa branche suivie
```

## Pièges courants

- Croire que « ahead by 1 » est à jour en temps réel : le compte vient du dernier `fetch`.
- Confondre upstream et `origin` : origin est un dépôt distant, upstream est une branche de ce dépôt.

## À retenir

- La branche distante que suit une branche locale.
- `-u` au premier push la définit.
- `git status` compare à elle.
