---
mot: DAG
titre: DAG
niveau: 3
voir_aussi: [GRAPHE, PARENT, HASH, ANCETRE]
docs:
  - titre: Pro Git – Les objets Git
    url: https://git-scm.com/book/fr/v2/Les-tripes-de-Git-Les-objets-de-Git
defis:
  - affirmation: "Un commit peut pointer vers l'un de ses propres descendants."
    reponse: faux
    explication: "Il n'y a aucun cycle : un commit pointe toujours vers des parents plus anciens."
    phrase: "Croire qu'une branche est une copie : ce n'est qu'un pointeur dans le graphe."
  - affirmation: "L'historique de Git est un graphe orienté acyclique."
    reponse: vrai
    explication: "« Orienté » : des flèches vers les parents ; « acyclique » : jamais de retour au point de départ."
    phrase: "Un commit ne change jamais : il se remplace."
---

## Définition

Le **DAG** (*directed acyclic graph*) est la **structure de l'historique** : les commits sont des nœuds, chacun pointe vers ses **parents**, et on ne revient **jamais** à un commit déjà visité. Les fusions et les ancêtres communs se calculent dessus.

## Analogie

Un arbre généalogique : on remonte vers les parents, jamais vers soi-même.

## En pratique

```bash
git log --graph --oneline --all       # le DAG vu dans le terminal
git rev-list --parents -n 1 HEAD      # un commit et ses parents
git merge-base A B                    # un calcul sur le graphe : l'ancêtre commun
```

## Pièges courants

- Croire qu'une branche est une copie : ce n'est qu'un pointeur dans le graphe.
- Réécrire un ancien commit : tous ses descendants doivent être recalculés.

## À retenir

- Orienté, sans cycle.
- Un commit ne change jamais : il se remplace.
