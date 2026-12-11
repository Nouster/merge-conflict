---
mot: UPSTREAM
titre: Upstream (branche suivie)
niveau: 2
voir_aussi: [REMOTE, ORIGIN, PUSH, PULL, FORK]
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

La branche **upstream** d'une branche locale est la branche distante qu'elle **suit**, par exemple `origin/feat/panier`. Une fois définie, `git push` et `git pull` sans argument la visent, et `git status` dit combien de commits on a d'avance ou de retard. Attention, le mot a un second usage : dans un fork, on nomme aussi `upstream`, par convention, le **dépôt distant** du projet d'origine.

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
- Confondre les deux sens du mot : la **branche suivie** (`origin/feat/panier`, celle de `git status`) et le **dépôt distant** qu'on nomme `upstream` par convention dans un fork (`git remote add upstream …`).

## À retenir

- La branche distante que suit une branche locale.
- `-u` au premier push la définit.
- `git status` compare à elle.
