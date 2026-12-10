---
mot: VIRGULE
titre: Virgule en JSON
niveau: 1
voir_aussi: [JSON, SYNTAXE, DEUXPOINTS]
docs:
  - titre: "MDN – SyntaxError: JSON.parse: bad parsing"
    url: https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Errors/JSON_bad_parse
defis:
  - affirmation: "Une virgule après le dernier élément est tolérée en JSON."
    reponse: faux
    explication: "Elle fait échouer la lecture."
    phrase: "Laisser une virgule finale après le dernier élément, comme l'autorise JavaScript."
  - affirmation: "La virgule sépare aussi les éléments d'un tableau."
    reponse: vrai
    explication: "`[1, 2, 3]`."
    phrase: "Jamais de virgule après le dernier élément."
---

## Définition

En JSON, la **virgule** sépare deux paires clé-valeur d'un objet, ou deux éléments d'un tableau. Elle ne doit **jamais** suivre le dernier élément : cette virgule finale fait échouer la lecture.

## Analogie

Une liste de courses dictée : « pain, lait, œufs » ; on ne dit pas « œufs, » puis on s'arrête.

## En pratique

```json
{ "titre": "Dune", "tags": ["sf", "classique"] }
```

## Pièges courants

- Laisser une virgule finale après le dernier élément, comme l'autorise JavaScript.
- Oublier la virgule entre deux paires en ajoutant une ligne.

## À retenir

- La virgule sépare les paires d'un objet et les éléments d'un tableau.
- Jamais de virgule après le dernier élément.
