---
mot: PARSER
titre: Parser du JSON
niveau: 1
voir_aussi: [JSON, SERIALISER, SYNTAXE]
docs:
  - titre: MDN – JSON.parse()
    url: https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse
defis:
  - affirmation: "`JSON.parse` corrige les petites erreurs de syntaxe."
    reponse: faux
    explication: "Il lève une erreur."
    phrase: "À la moindre faute, `JSON.parse` lève une erreur au lieu de corriger."
  - affirmation: "Parser transforme un texte en objets manipulables."
    reponse: vrai
    explication: "Le contraire de sérialiser."
    phrase: "Parser transforme un texte en objets ; c'est l'inverse de sérialiser."
---

## Définition

**Parser** (analyser), c'est lire un **texte** pour en faire des **objets** qu'un programme manipule. En JavaScript, `JSON.parse` le fait ; à la moindre faute de syntaxe, il lève une `SyntaxError`. L'opération inverse est la sérialisation.

## Analogie

Un traducteur qui lit une lettre et en fait des fiches classées : si la lettre est illisible, il la rend.

## En pratique

```javascript
try {
  const livre = JSON.parse('{"titre": "Dune"}');
  console.log(livre.titre);
} catch (e) {
  console.error("JSON invalide", e);
}
```

## Pièges courants

- Appeler `JSON.parse` sur une réponse sans prévoir le cas d'un texte invalide.
- Parser deux fois un objet déjà parsé.

## À retenir

- Parser transforme un texte en objets ; c'est l'inverse de sérialiser.
- À la moindre faute, `JSON.parse` lève une erreur au lieu de corriger.
