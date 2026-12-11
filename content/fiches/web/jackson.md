---
mot: JACKSON
titre: Jackson
niveau: 2
voir_aussi: [SERIALISER, JSON, REQUESTBODY]
docs:
  - titre: Jackson – Projet sur GitHub
    url: https://github.com/FasterXML/jackson
defis:
  - affirmation: "Il faut écrire le JSON à la main dans chaque contrôleur Spring."
    reponse: faux
    explication: "Jackson le fait seul."
    phrase: "Jackson convertit objets Java et JSON dans les deux sens."
  - affirmation: "Jackson s'appuie sur les getters ou les champs de l'objet."
    reponse: vrai
    explication: "Pour savoir quoi écrire."
    phrase: "Il se fonde sur les getters ou les champs pour nommer les clés."
---

## Définition

**Jackson** est la bibliothèque Java qui **convertit** objets et JSON dans les deux sens. Spring Boot l'utilise automatiquement : il lit le corps des requêtes et écrit celui des réponses. Il se sert des getters (ou des champs d'un record) pour nommer les clés.

## Analogie

L'interprète d'une réunion internationale : chacun parle sa langue, il traduit dans les deux sens.

## En pratique

```json
{ "id": 42, "titre": "Dune", "auteur": { "nom": "Herbert" } }
```

## Pièges courants

- Créer un `ObjectMapper` à chaque requête au lieu de réutiliser celui de Spring.
- Exposer un champ sensible parce qu'il a un getter.

## À retenir

- Jackson convertit objets Java et JSON dans les deux sens.
- Il se fonde sur les getters ou les champs pour nommer les clés.
