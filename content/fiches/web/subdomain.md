---
mot: SUBDOMAIN
titre: SUBDOMAIN
niveau: 1
voir_aussi: [CHILD, DOT]
docs:
  - titre: "MDN – Glossaire : Domain"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Domain
defis:
  - affirmation: "Un sous-domaine peut pointer vers un autre serveur que son domaine."
    reponse: vrai
    explication: "Chaque sous-domaine a ses propres enregistrements DNS."
    phrase: "Un sous-domaine peut pointer vers un autre serveur que son domaine."
  - affirmation: "Un cookie posé sur exemple.fr n'atteint jamais api.exemple.fr."
    reponse: faux
    explication: "Avec l'attribut Domain, le cookie est partagé avec les sous-domaines."
    phrase: "Croire qu'un cookie posé sur exemple.fr n'atteint jamais api.exemple.fr : avec l'attribut Domain, il y arrive."
---

## Définition

Un **sous-domaine** est un nom placé devant un domaine : dans `api.exemple.fr`, `api` est un sous-domaine d'`exemple.fr`. Il peut pointer vers un autre serveur que le domaine principal.

## Analogie

Un étage d'un immeuble : il a sa propre porte, mais reste dans le même bâtiment.

## En pratique

```text
api.exemple.fr
blog.exemple.fr
exemple.fr
```

## Pièges courants

- Croire que www est obligatoire : c'est un sous-domaine comme les autres, souvent un simple alias.
- Croire qu'un cookie posé sur exemple.fr n'atteint jamais api.exemple.fr : avec l'attribut Domain, il y arrive.

## À retenir

- Un sous-domaine se place devant le domaine, séparé par un point.
- Un sous-domaine peut pointer vers un autre serveur que son domaine.
