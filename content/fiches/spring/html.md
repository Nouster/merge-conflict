---
mot: HTML
titre: "HTML"
niveau: 2
voir_aussi: ["XSS", "COOKIE"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "Le HTML décrit la structure d'une page web."
    reponse: vrai
    explication: "Il utilise des balises pour organiser le contenu."
    phrase: "Les balises décrivent la structure, pas le comportement."
  - affirmation: "Le HTML est un langage de programmation côté serveur."
    reponse: faux
    explication: "Il décrit la structure, il n'exécute pas de logique."
    phrase: "Une donnée saisie n'est pas du HTML sûr par défaut."
---

## Définition

Langage de **balisage** qui décrit la **structure** d'une page web : titres, paragraphes, formulaires, liens.

## Analogie

Comme le plan d'un bâtiment, qui indique où vont les murs et les portes.

## En pratique

```text
<input name="nom" value="${nom}"> <!-- valeur à échapper côté serveur -->
```

## Pièges courants

- Une donnée saisie n'est pas du HTML sûr par défaut.
- Le HTML n'est pas un langage de programmation.

## À retenir

- Les balises décrivent la structure, pas le comportement.
- Échapper les valeurs avant de les afficher.
