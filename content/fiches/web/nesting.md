---
mot: "NESTING"
titre: "Ressources imbriquées"
niveau: 2
voir_aussi: [RELATION, PATTERN]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/REST
defis:
  - reponse: vrai
    affirmation: "Deux niveaux d'imbrication suffisent souvent avant de passer à un accès direct."
    explication: "L'imbrication exprime l'appartenance : /auteurs/42/livres lit les livres de l'auteur 42."
    phrase: "Deux niveaux d'imbrication suffisent souvent avant de passer à un accès direct."
  - reponse: faux
    affirmation: "Une URL imbriquée doit toujours contenir au moins trois niveaux de chemin."
    explication: "Aucune règle n'impose trois niveaux : l'imbrication se limite souvent à deux."
    phrase: "Ne pas confondre imbrication d'URL et imbrication d'objets JSON : une URL décrit des chemins, pas la structure des données."
---

## Définition

Le **nesting** d'une ressource place une sous-ressource dans l'URL de sa parente, comme `/auteurs/42/livres`, pour exprimer une appartenance. Il devient vite profond, et on le limite souvent à deux niveaux.

## Analogie

C'est un classeur rangé dans un dossier : il n'existe que dans le dossier qui le contient.

## En pratique

```http
GET /authors/42/books?page=2 HTTP/1.1
Host: api.example.com
```

## Pièges courants

- Ne pas confondre imbrication d'URL et imbrication d'objets JSON : une URL décrit des chemins, pas la structure des données.
- Une imbrication trop profonde rend les URL rigides : un accès direct à la ressource enfant est souvent plus simple.

## À retenir

- Une URL imbriquée exprime une appartenance entre deux ressources.
- Deux niveaux d'imbrication suffisent souvent avant de passer à un accès direct.
