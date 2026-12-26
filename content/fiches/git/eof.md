---
mot: "EOF"
titre: "Fin de fichier"
niveau: 3
voir_aussi: [LINK, PATH]
docs:
  - titre: "Documentation référence – Fin de fichier"
    url: https://www.gnu.org/software/bash/manual/html_node/Redirections.html
defis:
  - affirmation: "Le mot EOF est obligatoire pour un heredoc."
    reponse: faux
    explication: "Tout mot convient."
    phrase: "Indenter le marqueur de fin sans `<<-`."
  - affirmation: "`--eol` de Git montre les fins de ligne."
    reponse: vrai
    explication: "Le marqueur de fin est seul sur sa ligne."
    phrase: "Le marqueur de fin est seul sur sa ligne."
---

## Définition

**EOF** marque la **fin d'un texte** donné sur plusieurs lignes au shell.

## Analogie

Le point final d'une dictée.

## En pratique

```bash
cat <<EOF > notes.txt
bonjour
EOF
```

## Pièges courants

- Indenter le marqueur de fin sans `<<-`.
- Laisser des variables se substituer sans le vouloir.

## À retenir

- Le marqueur de fin est seul sur sa ligne.
- Des guillemets bloquent la substitution.
