---
mot: DIFF
titre: Différence entre deux versions
niveau: 3
voir_aussi: [ASSERTION, EXPECTED, ACTUAL, SNAPSHOT]
docs:
  - titre: Git – git diff
    url: https://git-scm.com/docs/git-diff
defis:
  - affirmation: "La forme à trois points de `git diff` part de l'ancêtre commun."
    reponse: vrai
    explication: "Elle ignore les ajouts faits ensuite sur la base."
    phrase: "La forme à trois points part de l'ancêtre commun."
  - affirmation: "On peut accepter un diff de snapshot sans le lire."
    reponse: faux
    explication: "Il faut le relire."
    phrase: "Accepter un diff de snapshot sans le lire."
---

## Définition

Un diff **montre les lignes ajoutées et retirées entre deux versions**. En test, il compare aussi la valeur attendue et la valeur reçue.

## Analogie

Le jeu des différences : seules les cases modifiées sont entourées.

## En pratique

```bash
# changements de la branche depuis son point de départ
git diff main...HEAD

# seulement les noms des fichiers touchés
git diff --name-only main...HEAD
```

## Pièges courants

- Confondre `main..HEAD` et `main...HEAD` dans `git diff`.
- Accepter un diff de snapshot sans le lire.

## À retenir

- Un diff montre ce qui a changé.
- La forme à trois points part de l'ancêtre commun.
