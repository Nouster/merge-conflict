---
mot: LIEN
titre: Lien hypertexte
niveau: 1
voir_aussi: [URL, HTML, FRAGMENT]
docs:
  - titre: MDN – L'élément a
    url: https://developer.mozilla.org/fr/docs/Web/HTML/Reference/Elements/a
defis:
  - affirmation: "Un lien ne peut mener qu'à une autre page du même site."
    reponse: faux
    explication: "Il vise n'importe quelle adresse."
    phrase: "Un lien vise n'importe quelle adresse, même un autre site."
  - affirmation: "Un lien qui commence par `#` reste sur la même page."
    reponse: vrai
    explication: "Il vise un fragment."
    phrase: "Un lien qui commence par `#` reste sur la même page."
---

## Définition

Un **lien** (`<a href="…">`) relie une page à une autre adresse : une page du même site, un autre site, un fichier, ou une partie de la page avec `#`. Au clic, le navigateur envoie une requête **GET** vers cette adresse.

## Analogie

Un renvoi en bas de page dans un livre : « voir chapitre 4 ».

## En pratique

```html
<a href="https://exemple.fr/livres">Catalogue</a>
<a href="/contact">Contact</a>
<a href="#avis">Aller aux avis</a>
```

## Pièges courants

- Écrire « cliquez ici » au lieu d'un texte qui dit où mène le lien.
- Utiliser un lien pour une action qui modifie des données : un lien envoie un GET.

## À retenir

- Un lien vise n'importe quelle adresse, même un autre site.
- Un lien qui commence par `#` reste sur la même page.
