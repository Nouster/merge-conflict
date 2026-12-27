---
mot: INDEX
titre: Index (page d'accueil)
niveau: 1
voir_aussi: [MISSING, EMPTY]
docs:
  - titre: MDN – Serveur (glossaire)
    url: https://developer.mozilla.org/en-US/docs/Glossary/Server
defis:
  - affirmation: "Un dossier renvoie son index.html par défaut."
    reponse: vrai
    explication: "C'est la page servie quand l'adresse désigne un dossier sans fichier précis."
    phrase: "Un dossier renvoie son index.html par défaut."
  - affirmation: "Un index de base de données est un fichier HTML."
    reponse: faux
    explication: "C'est une structure interne qui accélère les recherches."
    phrase: "Croire qu'un index de base de données est un fichier : c'est une structure qui accélère les recherches."
---

## Définition

Un **index** (index.html) est la page servie par défaut quand l'adresse désigne un dossier. Sans elle, un serveur mal configuré peut afficher la liste brute des fichiers. Dans une base de données, un index est une structure qui accélère les recherches.

## Analogie

La page de garde d'un classeur : on l'ouvre en premier, faute de précision.

## En pratique

```html
<!-- index.html : servi quand on demande le dossier /blog/ -->
<h1>Bienvenue sur le blog</h1>
```

## Pièges courants

- Oublier index.html dans un dossier : le visiteur voit la liste des fichiers ou une erreur.
- Croire qu'un index de base de données est un fichier : c'est une structure qui accélère les recherches.

## À retenir

- Un dossier renvoie son index.html par défaut.
- Un index de base de données accélère les recherches.
