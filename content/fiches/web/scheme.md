---
mot: SCHEME
titre: SCHEME
niveau: 1
voir_aussi: [URN, AUTHORITY]
docs:
  - titre: "MDN – Glossaire : URI"
    url: https://developer.mozilla.org/en-US/docs/Glossary/URI
defis:
  - affirmation: "Le schéma précède le premier « : » de l'URL."
    reponse: vrai
    explication: "Dans `https://…`, le schéma est `https`, avant le premier deux-points."
    phrase: "Le schéma précède le premier « : » de l'URL."
  - affirmation: "Une URL sans schéma est toujours une adresse absolue."
    reponse: faux
    explication: "Sans schéma ni hôte, l'URL se résout par rapport à la page courante."
    phrase: "Croire qu'une URL sans schéma est absolue : elle est relative au document courant."
---

## Définition

Le **schéma** (scheme) est le premier élément d'une URL, suivi de `:` : il indique le protocole à utiliser, comme `https:` ou `mailto:`.

## Analogie

La langue d'une lettre : elle dit comment la lire.

## En pratique

```text
https://exemple.fr/page
mailto:contact@exemple.fr
```

## Pièges courants

- Croire qu'une URL sans schéma est absolue : elle est relative au document courant.
- Utiliser http: pour un site sécurisé : préférer https:.

## À retenir

- Le schéma précède le premier « : » de l'URL.
- Un schéma indique le protocole : https, mailto, tel…
