---
mot: "EOL"
titre: "Fin de ligne"
niveau: 3
voir_aussi: [AUTOCRLF, CHECK]
docs:
  - titre: "Documentation Git – Fin de ligne"
    url: https://git-scm.com/docs/gitattributes
defis:
  - affirmation: "L'attribut `eol` s'applique aux binaires."
    reponse: faux
    explication: "Il vise le texte."
    phrase: "Mélanger LF et CRLF dans un script shell."
  - affirmation: "Les scripts shell veulent LF."
    reponse: vrai
    explication: "L'attribut vaut pour tous."
    phrase: "L'attribut vaut pour tous."
---

## Définition

**`eol`** fixe la **fin de ligne** d'un fichier extrait.

## Analogie

Choisir le point ou le point-virgule pour toute l'équipe.

## En pratique

```bash
git ls-files --eol
```

## Pièges courants

- Mélanger LF et CRLF dans un script shell.
- Changer l'attribut sans renormaliser.

## À retenir

- L'attribut vaut pour tous.
- `ls-files --eol` diagnostique.
