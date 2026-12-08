---
mot: COMMIT
titre: Commit
niveau: 1
voir_aussi: [ADD, LOG, SNAPSHOT, AMEND]
docs:
  - titre: Documentation Git – git commit
    url: https://git-scm.com/docs/git-commit
  - titre: Pro Git (en français)
    url: https://git-scm.com/book/fr/v2
defis:
  - affirmation: "Un bon commit contient un seul changement cohérent."
    reponse: vrai
    explication: "Un énorme commit qui mélange tout est difficile à relire et à annuler."
    phrase: "Un commit = un changement cohérent + un message clair."
  - affirmation: "« fix » ou « wip » sont de bons messages de commit."
    reponse: faux
    explication: "Ils rendent l'historique illisible."
    phrase: "Écrire des messages vagues (« fix », « wip ») : l'historique devient illisible."
pas_a_pas:
  commits:
    - { id: a1, msg: init }
    - { id: b2, msg: panier }
    - { id: c3, msg: total TTC }
  modes:
    - etapes:
        - legende: "main pointe sur b2, le dernier commit."
          caches: [c3]
          refs: [main@b2]
        - legende: "git add : le changement est prêt dans l'index, mais aucun commit n'existe encore."
          caches: [c3]
          refs: [main@b2]
        - legende: "git commit : c3 naît avec b2 comme parent, et main avance sur c3."
          refs: [main@c3]
---

## Définition

Un **commit** enregistre l'état du projet à un instant donné : les fichiers indexés, un **message**, un **auteur**, une date et un lien vers le commit précédent. Il est identifié par une **empreinte** (SHA-1) unique. Une suite de commits forme l'historique.

## Analogie

Une photo datée et légendée dans un album : on peut toujours revenir la regarder, et l'album raconte l'histoire du projet dans l'ordre.

## En pratique

```bash
git add src/Panier.java
git commit -m "feat(panier): calcule le total TTC"
git log --oneline -1     # a1b2c3d feat(panier): calcule le total TTC
```

## Pièges courants

- Écrire des messages vagues (« fix », « wip ») : l'historique devient illisible.
- Faire un énorme commit qui mélange plusieurs changements.
- Commiter des fichiers générés ou des secrets (mots de passe, clés).

## À retenir

- Un commit = un changement cohérent + un message clair.
- Identifié par une empreinte unique.
- Petits commits fréquents.
