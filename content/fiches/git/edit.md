---
mot: "EDIT"
titre: "Modifier en ligne"
niveau: 1
voir_aussi: ["FILE", "COMMIT"]
docs:
  - titre: "Documentation Git – Modifier en ligne"
    url: https://git-scm.com/docs/git-rebase
defis:
  - affirmation: "Modifier en ligne ne laisse aucune trace."
    reponse: faux
    explication: "C'est un commit comme un autre."
    phrase: "Oublier de récupérer le commit créé en ligne avant de pousser."
  - affirmation: "On peut proposer la modification dans une branche."
    reponse: vrai
    explication: "Une modification en ligne est un commit."
    phrase: "Une modification en ligne est un commit."
---

## Définition

**Edit** (le crayon) permet de **modifier un fichier** directement sur le site ; l'enregistrement crée un commit.

## Analogie

Corriger une faute sur l'affiche au feutre.

## En pratique

```bash
gh issue edit 12 --title "Nouveau titre"
git pull
```

## Pièges courants

- Oublier de récupérer le commit créé en ligne avant de pousser.
- Modifier `main` directement sans relecture.

## À retenir

- Une modification en ligne est un commit.
- On fait ensuite un `git pull`.
