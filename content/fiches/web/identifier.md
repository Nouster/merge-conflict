---
mot: "IDENTIFIER"
titre: "Identifiant"
niveau: 2
voir_aussi: [ULID, PREFIX]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/Identifier
defis:
  - reponse: vrai
    affirmation: "Un identifiant stable évite de casser les liens existants."
    explication: "Un identifiant désigne une ressource de façon unique."
    phrase: "Un identifiant stable évite de casser les liens existants."
  - reponse: faux
    affirmation: "Une URL n'est jamais un identifiant de ressource."
    explication: "Une URL est un identifiant qui indique aussi comment accéder à la ressource."
    phrase: "Ne pas confondre identifiant et URL : une URL est un identifiant qui indique aussi comment accéder à la ressource."
---

## Définition

Un **identifiant** désigne une ressource de façon unique, comme un `id` dans une URL ou un URI. Un URI est un identifiant, et une URL en est un cas particulier qui indique aussi comment accéder à la ressource.

## Analogie

C'est le numéro de sécurité sociale d'une personne : il la désigne sans dire où elle habite.

## En pratique

```text
https://api.example.com/articles/42
id: 42
```

## Pièges courants

- Ne pas confondre identifiant et URL : une URL est un identifiant qui indique aussi comment accéder à la ressource.
- Un identifiant doit rester stable : changer un id casse les liens existants.

## À retenir

- Un identifiant désigne une ressource de façon unique.
- Un identifiant stable évite de casser les liens existants.
