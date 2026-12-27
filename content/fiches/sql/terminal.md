---
mot: TERMINAL
titre: TERMINAL
niveau: 1
voir_aussi: [SHELL, PROMPT, CLIENT]
docs:
  - titre: Documentation SQLite – Interface en ligne de commande
    url: https://www.sqlite.org/cli.html
defis:
  - affirmation: "`.tables` est une instruction SQL qu'on peut écrire dans n'importe quel SGBD."
    reponse: faux
    explication: "`.tables` est une commande de l'outil sqlite3, pas du SQL."
    phrase: "Mélanger les commandes : `.tables` est pour `sqlite3`, pas pour le SQL."
  - affirmation: "Dans le terminal `sqlite3`, une requête reste en attente tant que le `;` n'est pas tapé."
    reponse: vrai
    explication: "L'outil attend la fin de l'instruction avant de l'exécuter."
    phrase: "Oublier le `;` final : le terminal attend la suite au lieu d'exécuter."
---

## Définition

Le **terminal** est la fenêtre où l'on tape des commandes en texte : `sqlite3`, `psql`, ou le shell du système. Chaque outil y ajoute ses propres commandes.

## Analogie

Un guichet à commandes : on écrit sa demande sur un formulaire, et l'employé ne la traite qu'une fois la ligne terminée.

## En pratique

```text
$ sqlite3 boutique.db
sqlite> SELECT COUNT(*) FROM client;
sqlite> .tables
```

## Pièges courants

- Oublier le `;` final : le terminal attend la suite au lieu d'exécuter.
- Mélanger les commandes : `.tables` est pour `sqlite3`, pas pour le SQL.

## À retenir

- Le terminal exécute des commandes texte.
- Chaque outil a ses commandes.
- Terminer les instructions SQL par `;`.
