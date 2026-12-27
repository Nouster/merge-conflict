---
mot: DOT
titre: DOT
niveau: 1
voir_aussi: [TLD, SUBDOMAIN]
docs:
  - titre: "MDN – Glossaire : Domain name"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Domain_name
defis:
  - affirmation: "Le point final d'un nom complet désigne la racine DNS."
    reponse: vrai
    explication: "C'est la racine de l'arbre DNS, qu'on écrit avec un point final."
    phrase: "Le point final d'un nom complet désigne la racine DNS."
  - affirmation: "Le point sépare les chemins d'une URL."
    reponse: faux
    explication: "Les chemins se séparent avec « / » ; le point sépare les étiquettes d'un domaine."
    phrase: "Croire qu'un point sert à séparer les chemins d'URL : ce sont les barres obliques qui le font."
---

## Définition

Le **point** (dot) sépare les étiquettes d'un nom de domaine : `api.exemple.fr` en compte deux. Un point final dans un nom complet désigne la racine DNS.

## Analogie

Les barres d'un classement : chaque point marque un étage de la hiérarchie.

## En pratique

```text
api.exemple.fr        -> 3 étiquettes, 2 points
exemple.fr.           -> le point final désigne la racine
```

## Pièges courants

- Écrire un point en trop : « exemple.fr.. » crée une étiquette vide, donc une erreur.
- Croire qu'un point sert à séparer les chemins d'URL : ce sont les barres obliques qui le font.

## À retenir

- Le point sépare les étiquettes d'un nom de domaine.
- Le point final d'un nom complet désigne la racine DNS.
