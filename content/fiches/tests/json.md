---
mot: JSON
titre: "JSON"
niveau: 1
voir_aussi: [HTTP, RESPONSE, DATA]
docs:
  - titre: "MDN – JSON"
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON
defis:
  - affirmation: "`JSON.parse` transforme un texte en objet."
    reponse: vrai
    explication: "L'inverse est `JSON.stringify`."
    phrase: "`JSON.parse` lit, `JSON.stringify` écrit."
  - affirmation: "JSON accepte les commentaires."
    reponse: faux
    explication: "La syntaxe ne les prévoit pas."
    phrase: "Mettre des commentaires ou une virgule finale."
---

## Définition

**JSON** est un **format texte pour échanger des données** sous forme de clés et de valeurs. Les API l'emploient souvent, et les tests en vérifient le contenu.

## Analogie

Une fiche à cases nommées que n'importe quel service sait lire.

## En pratique

```javascript
test('lit du JSON', () => {
  const texte = '{"nom": "Ada", "actif": true}';
  const user = JSON.parse(texte); // texte vers objet
  expect(user.nom).toBe('Ada');
});
```

## Pièges courants

- Mettre des commentaires ou une virgule finale.
- Écrire des clés sans guillemets doubles.

## À retenir

- Clés entre guillemets doubles.
- `JSON.parse` lit, `JSON.stringify` écrit.
