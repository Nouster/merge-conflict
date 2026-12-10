---
mot: SLUG
titre: Slug
niveau: 2
voir_aussi: [IDENTIFIANT, KEBAB, URL]
docs:
  - titre: "MDN – Glossaire : Slug"
    url: https://developer.mozilla.org/fr/docs/Glossary/Slug
defis:
  - affirmation: "Un slug peut contenir des espaces et des accents."
    reponse: faux
    explication: "On les remplace par des tirets et des lettres simples."
    phrase: "Un slug est en minuscules, sans accents ni espaces."
  - affirmation: "Deux articles au même titre ont besoin de slugs différents."
    reponse: vrai
    explication: "Sinon l'adresse est ambiguë."
    phrase: "Il doit rester unique dans sa collection."
---

## Définition

Un **slug** est la fin **lisible** d'une URL, tirée d'un titre : « Mon premier billet » donne `mon-premier-billet`. Minuscules, sans accents ni espaces, mots reliés par des tirets. Il aide les humains et les moteurs de recherche.

## Analogie

Le titre d'un dossier écrit sur la tranche : court, lisible, sans fioritures.

## En pratique

```http
GET /articles/mon-premier-billet HTTP/1.1
Host: blog.exemple.fr
```

## Pièges courants

- Laisser des accents ou des espaces dans un slug.
- Changer le slug quand on corrige le titre, sans redirection : les anciens liens cassent.

## À retenir

- Un slug est en minuscules, sans accents ni espaces.
- Il doit rester unique dans sa collection.
