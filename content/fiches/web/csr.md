---
mot: "CSR"
titre: "Rendu côté client"
niveau: 3
voir_aussi: [SPA, HINT]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/CSR
defis:
  - reponse: vrai
    affirmation: "Avec CSR, le navigateur fabrique le contenu à partir du JavaScript."
    explication: "Le serveur n'envoie pas le contenu final."
    phrase: "Avec CSR, le navigateur fabrique le contenu à partir du JavaScript."
  - reponse: faux
    affirmation: "Avec CSR, le serveur envoie déjà le contenu complet de la page."
    explication: "Le HTML initial reste presque vide tant que le script n'est pas exécuté."
    phrase: "Le HTML initial reste presque vide tant que le script n'est pas exécuté."
---

## Définition

Le **rendu côté client** (CSR) fait construire la page par le JavaScript dans le navigateur. Le serveur envoie un HTML presque vide, puis le script ajoute le contenu.

## Analogie

Un kit de meuble livré à plat : c'est le client qui monte le meuble sur place.

## En pratique

```html
<!doctype html>
<html>
  <body><div id="root"></div><script src="/bundle.js"></script></body>
</html>
```

## Pièges courants

- Un robot qui n'exécute pas le JavaScript voit une page presque vide.
- Le premier affichage attend le téléchargement et l'exécution du JavaScript.

## À retenir

- Avec CSR, le navigateur fabrique le contenu à partir du JavaScript.
- Le HTML initial reste presque vide tant que le script n'est pas exécuté.
