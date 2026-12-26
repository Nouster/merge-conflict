---
mot: BINARY
titre: "Fichier binaire"
niveau: 1
voir_aussi: [GZIP, MODULE, PHASE]
docs:
  - titre: "go.dev – Fichier binaire"
    url: https://go.dev/doc/tutorial/compile-install
defis:
  - affirmation: "Un binaire est souvent le résultat d'une compilation."
    reponse: vrai
    explication: "C'est souvent le résultat d'une compilation."
    phrase: "Résultat de la compilation."
  - affirmation: "Git compare très bien deux versions d'un binaire."
    reponse: faux
    explication: "Un binaire compilé pour un système ne tourne pas forcément sur un autre."
    phrase: "Git compare mal les binaires : il vaut mieux les publier dans un registre."
---

## Définition

Un **binaire** contient des instructions ou des données illisibles en texte. C'est souvent le résultat d'une compilation.

## Analogie

Un plat cuisiné : on le mange, on ne relit plus la recette dedans.

## En pratique

```bash
go build -o app .   # produit le binaire
./app
```

## Pièges courants

- Git compare mal les binaires : il vaut mieux les publier dans un registre.
- Un binaire compilé pour un système ne tourne pas forcément sur un autre.

## À retenir

- Résultat de la compilation.
- On le stocke hors de Git.
