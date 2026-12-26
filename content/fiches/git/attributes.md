---
mot: "ATTRIBUTES"
titre: ".gitattributes"
niveau: 3
voir_aussi: [EOL, FILTER]
docs:
  - titre: "Documentation Git – .gitattributes"
    url: https://git-scm.com/docs/gitattributes
defis:
  - affirmation: "Les attributs ne concernent que les droits des fichiers."
    reponse: faux
    explication: "Ils règlent bien plus."
    phrase: "Oublier de marquer les binaires."
  - affirmation: "`check-attr` vérifie."
    reponse: vrai
    explication: "Le fichier versionné vaut pour tous."
    phrase: "Le fichier versionné vaut pour tous."
---

## Définition

Les **attributes** **règlent le traitement des fichiers** par motif.

## Analogie

L'étiquette de lavage de chaque type de linge.

## En pratique

```bash
git check-attr -a app.js
```

## Pièges courants

- Oublier de marquer les binaires.
- Changer les fins de ligne sans renormaliser.

## À retenir

- Le fichier versionné vaut pour tous.
- `.git/info/attributes` reste local.
