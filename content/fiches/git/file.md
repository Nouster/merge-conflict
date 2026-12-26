---
mot: "FILE"
titre: "Fichier"
niveau: 1
voir_aussi: ["FILES"]
docs:
  - titre: "Documentation Git – Fichier"
    url: https://git-scm.com/docs/gitglossary
defis:
  - affirmation: "Git versionne les dossiers vides."
    reponse: faux
    explication: "Il ne suit que les fichiers."
    phrase: "Versionner des fichiers générés."
  - affirmation: "`.gitignore` exclut certains fichiers."
    reponse: vrai
    explication: "Git suit des fichiers."
    phrase: "Git suit des fichiers."
---

## Définition

Un **fichier** est l'unité que Git **suit, compare et valide**.

## Analogie

Une page dans un classeur.

## En pratique

```bash
git add notes.txt
git log -- notes.txt
```

## Pièges courants

- Versionner des fichiers générés.
- Valider un fichier contenant un secret.

## À retenir

- Git suit des fichiers.
- Un dossier vide n'est pas suivi.
