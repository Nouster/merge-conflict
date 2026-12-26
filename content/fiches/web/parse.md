---
mot: PARSE
titre: PARSE
niveau: 1
voir_aussi: [PARSER, SCHEMA]
docs:
  - titre: "MDN – JSON.parse()"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse
defis:
  - affirmation: "JSON.parse() transforme du texte JSON en valeur JavaScript."
    reponse: vrai
    explication: "C'est l'opération inverse de JSON.stringify()."
    phrase: "JSON.parse() transforme du texte JSON en valeur JavaScript."
  - affirmation: "JSON.parse() accepte aussi des apostrophes autour des clés."
    reponse: faux
    explication: "Le JSON exige des guillemets doubles ; sinon l'analyse échoue."
    phrase: "Utiliser des apostrophes dans du JSON : seules les guillemets doubles sont acceptées."
---

## Définition

**Parser** une chaîne, c'est la transformer en structure de données. Ici, `JSON.parse()` transforme un texte JSON en objet JavaScript.

## Analogie

Lire une recette écrite et la transformer en liste de courses classée par rayon.

## En pratique

```javascript
const texte = '{"nom": "Ada", "age": 36}';
const donnees = JSON.parse(texte);
console.log(donnees.nom); // 'Ada'
```

## Pièges courants

- Passer un objet déjà lu à JSON.parse : il attend une chaîne de texte.
- Utiliser des apostrophes dans du JSON : seules les guillemets doubles sont acceptées.

## À retenir

- JSON.parse() transforme du texte JSON en valeur JavaScript.
- Un texte mal formé lève une SyntaxError.
