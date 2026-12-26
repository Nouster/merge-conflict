---
mot: PERMALINK
titre: PERMALINK
niveau: 1
voir_aussi: [REDIRECT, SLASH]
docs:
  - titre: MDN – Qu'est-ce qu'une URL ?
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL
defis:
  - affirmation: "Une ancienne URL doit être redirigée (301) si le permalien change."
    reponse: vrai
    explication: "Sans redirection, les liens existants pointent vers une page qui n'existe plus."
    phrase: "Une ancienne URL doit être redirigée (301) si le permalien change."
  - affirmation: "L'URL de la page d'accueil est un bon permalien."
    reponse: faux
    explication: "Elle change avec les nouveaux articles : ce n'est pas une adresse stable."
    phrase: "Prendre l'URL de la page d'accueil pour un permalien : elle change avec les nouveaux articles."
---

## Définition

Un **permalien** (permalink) est une URL stable qui désigne toujours le même contenu, par exemple un article de blog, même si la page d'accueil change.

## Analogie

Le numéro de téléphone fixe d'une personne, à l'opposé d'une position GPS qui change.

## En pratique

```text
https://blog.exemple.fr/2026/12/mon-article
https://blog.exemple.fr/2026/12/autre-article
```

## Pièges courants

- Changer le titre d'un article sans rediriger l'ancienne URL : les liens externes se cassent.
- Prendre l'URL de la page d'accueil pour un permalien : elle change avec les nouveaux articles.

## À retenir

- Un permalien reste identique dans le temps.
- Une ancienne URL doit être redirigée (301) si le permalien change.
