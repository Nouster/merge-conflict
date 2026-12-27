---
mot: "NETRC"
titre: "Fichier .netrc"
niveau: 3
voir_aussi: [HELPER, CORE]
docs:
  - titre: "Documentation Git – Fichier .netrc"
    url: https://git-scm.com/docs/gitcredentials
defis:
  - affirmation: "`.netrc` chiffre les mots de passe."
    reponse: faux
    explication: "Il les garde en clair."
    phrase: "Le laisser lisible par tous."
  - affirmation: "`curl --netrc` le lit."
    reponse: vrai
    explication: "Le contenu est en clair."
    phrase: "Le contenu est en clair."
---

## Définition

**`.netrc`** garde des **identifiants par machine**, en clair.

## Analogie

Un carnet de mots de passe sans serrure.

## En pratique

```bash
ls -l ~/.netrc
chmod 600 ~/.netrc
```

## Pièges courants

- Le laisser lisible par tous.
- Le versionner avec ses fichiers de configuration.

## À retenir

- Le contenu est en clair.
- Les droits doivent être restreints.
