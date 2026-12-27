---
mot: "CRLF"
titre: "Fin de ligne Windows"
niveau: 2
voir_aussi: [WHITESPACE, STAT]
docs:
  - titre: "Documentation Git – Fin de ligne Windows"
    url: https://git-scm.com/docs/git-config
defis:
  - affirmation: "Linux termine ses lignes par CRLF."
    reponse: faux
    explication: "Il utilise LF."
    phrase: "Voir tout un fichier modifié à cause des fins de ligne."
  - affirmation: "`core.autocrlf` convertit."
    reponse: vrai
    explication: "`.gitattributes` unifie les fins de ligne."
    phrase: "`.gitattributes` unifie les fins de ligne."
---

## Définition

**CRLF** est la fin de ligne en **deux caractères** utilisée par Windows.

## Analogie

Le retour chariot suivi du saut de ligne des machines à écrire.

## En pratique

```bash
git config core.autocrlf true
git add --renormalize .
```

## Pièges courants

- Voir tout un fichier modifié à cause des fins de ligne.
- Laisser chacun régler sa machine à sa façon.

## À retenir

- `.gitattributes` unifie les fins de ligne.
- Unix utilise LF seul.
