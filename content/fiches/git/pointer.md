---
mot: "POINTER"
titre: "Pointeur LFS"
niveau: 3
voir_aussi: [LFS, OID]
docs:
  - titre: "Documentation GitHub – Pointeur LFS"
    url: https://github.com/git-lfs/git-lfs/blob/main/docs/spec.md
defis:
  - affirmation: "Un pointeur LFS contient le fichier compressé."
    reponse: faux
    explication: "Il n'en contient que la référence."
    phrase: "Cloner sans LFS et committer les pointeurs modifiés."
  - affirmation: "`git lfs pull` rapporte le contenu."
    reponse: vrai
    explication: "Il contient un oid et une taille."
    phrase: "Il contient un oid et une taille."
---

## Définition

Un **pointer** LFS est un **petit fichier texte** qui remplace un gros fichier dans Git.

## Analogie

Le ticket de consigne à la place de la valise.

## En pratique

```bash
git lfs pointer --file=logo.psd
```

## Pièges courants

- Cloner sans LFS et committer les pointeurs modifiés.
- Croire que le gros fichier est dans l'historique Git.

## À retenir

- Il contient un oid et une taille.
- Le contenu vit à part.
