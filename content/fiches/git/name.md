---
mot: "NAME"
titre: "Nom"
niveau: 3
voir_aussi: [TYPES, OWNER]
docs:
  - titre: "Documentation Git – Nom"
    url: https://git-scm.com/docs/git-config
defis:
  - affirmation: "`user.name` sert à se connecter au serveur."
    reponse: faux
    explication: "Il ne sert qu'aux commits."
    phrase: "Valider avec un nom de machine par défaut."
  - affirmation: "Le nom peut différer par dépôt."
    reponse: vrai
    explication: "`user.name` signe les commits."
    phrase: "`user.name` signe les commits."
---

## Définition

**`name`** désigne un **nom** : auteur, fichier ou clé.

## Analogie

L'étiquette sur la boîte.

## En pratique

```bash
git config user.name "Ada"
git log --name-status -1
```

## Pièges courants

- Valider avec un nom de machine par défaut.
- Confondre nom d'auteur et identifiant de connexion.

## À retenir

- `user.name` signe les commits.
- `--name-only` liste les fichiers.
