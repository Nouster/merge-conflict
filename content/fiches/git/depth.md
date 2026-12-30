---
mot: "DEPTH"
titre: "Profondeur de clone"
niveau: 2
voir_aussi: [SHALLOW, SPARSE]
docs:
  - titre: "Documentation Git – Profondeur de clone"
    url: https://git-scm.com/docs/git-clone
defis:
  - affirmation: "`--depth 1` supprime l'historique sur le serveur."
    reponse: faux
    explication: "Seul ton clone est limité."
    phrase: "Chercher un vieux commit dans un clone tronqué."
  - affirmation: "`fetch-depth: 0` récupère tout dans une action."
    reponse: vrai
    explication: "Le clone est plus rapide."
    phrase: "Le clone est plus rapide."
---

## Définition

**`--depth`** limite le **nombre de commits** récupérés.

## Analogie

Ne prendre que les derniers numéros d'une revue.

## En pratique

```bash
git clone --depth 1 https://github.com/git/git
git fetch --unshallow
```

## Pièges courants

- Chercher un vieux commit dans un clone tronqué.
- Utiliser `describe` sans les tags.

## À retenir

- Le clone est plus rapide.
- L'historique est tronqué.
