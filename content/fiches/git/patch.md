---
mot: PATCH
titre: Patch
niveau: 1
voir_aussi: [DIFF, COMMIT, MESSAGE, HOTE]
docs:
  - titre: Documentation Git – git format-patch
    url: https://git-scm.com/docs/git-format-patch
defis:
  - affirmation: "Un patch est un fichier exécutable."
    reponse: faux
    explication: "C'est un texte qui décrit des changements, qu'on applique avec `git apply`."
    phrase: "Appliquer un patch sur une version trop différente : il est refusé, ou des morceaux sautent."
  - affirmation: "`git diff > correctif.patch` crée un patch."
    reponse: vrai
    explication: "On peut ensuite l'envoyer par e-mail."
    phrase: "`git apply` pour l'appliquer."
---

## Définition

Un **patch** est un **fichier texte qui décrit des changements** (lignes ajoutées et retirées). On peut l'envoyer, puis l'**appliquer** ailleurs avec `git apply`.

## Analogie

Une feuille de corrections : on la passe à quelqu'un qui l'applique sur sa copie.

## En pratique

```bash
git diff > correctif.patch        # exporter les changements
git apply correctif.patch         # les appliquer ailleurs
git format-patch -1 HEAD          # un patch pour le dernier commit
```

## Pièges courants

- Appliquer un patch sur une version trop différente : il est refusé, ou des morceaux sautent.
- Croire que c'est un commit : il faut encore valider après `git apply`.

## À retenir

- Un texte de changements.
- `git apply` pour l'appliquer.
