---
mot: DIRECTORY
titre: DIRECTORY
niveau: 1
voir_aussi: [SLASH, PERMALINK]
docs:
  - titre: MDN – Qu'est-ce qu'une URL ?
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL
defis:
  - affirmation: "Un chemin qui finit par / désigne en général un dossier."
    reponse: vrai
    explication: "Le serveur traite ce chemin comme un dossier, souvent en servant son index."
    phrase: "Un chemin qui finit par / désigne en général un dossier."
  - affirmation: "Un chemin sans extension désigne forcément un fichier."
    reponse: faux
    explication: "Un chemin sans extension peut aussi être un dossier."
    phrase: "Croire qu'un chemin sans extension est toujours un fichier : il peut aussi désigner un dossier."
---

## Définition

Un **dossier** (directory) regroupe des fichiers et d'autres dossiers. Sur le web, un chemin qui se termine par `/` désigne en général un dossier, dont le serveur sert souvent le fichier `index.html`.

## Analogie

Une étagère étiquetée : on y range des livres et d'autres étagères.

## En pratique

```text
https://exemple.fr/blog/        -> dossier blog/
https://exemple.fr/blog/a.html  -> fichier a.html dans blog/
```

## Pièges courants

- Oublier le slash final : /blog et /blog/ peuvent donner deux réponses différentes.
- Croire qu'un chemin sans extension est toujours un fichier : il peut aussi désigner un dossier.

## À retenir

- Un chemin qui finit par / désigne en général un dossier.
- Le serveur cherche souvent index.html dans un dossier.
