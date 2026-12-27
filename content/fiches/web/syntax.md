---
mot: SYNTAX
titre: SYNTAX
niveau: 1
voir_aussi: [COLON, PARSE]
docs:
  - titre: "MDN – Glossaire : Syntax"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Syntax
defis:
  - affirmation: "Une virgule finale en trop rend un JSON invalide."
    reponse: vrai
    explication: "JSON refuse la virgule après le dernier élément, contrairement à JavaScript."
    phrase: "Une virgule finale est interdite en JSON, mais pas en JavaScript."
  - affirmation: "Une erreur de syntaxe n'empêche que la ligne fautive de s'exécuter."
    reponse: faux
    explication: "Le script entier ne démarre pas."
    phrase: "Une erreur de syntaxe bloque tout le script, même les lignes qui seraient correctes."
---

## Définition

La **syntaxe** est l'ensemble des règles d'écriture qui dictent la forme exacte d'un programme ou d'un JSON : mots-clés, parenthèses, virgules, guillemets.

## Analogie

Les règles de grammaire d'une phrase : sans ponctuation au bon endroit, la phrase ne se lit pas.

## En pratique

```javascript
const liste = [1, 2, 3];
console.log(liste[0]); // 1
```

## Pièges courants

- Une virgule finale en trop : JSON la refuse, alors que JavaScript l'accepte dans un objet.
- Une erreur de syntaxe bloque tout le script, même les lignes qui seraient correctes.

## À retenir

- Une erreur de syntaxe empêche l'exécution de tout le script.
- Une virgule finale est interdite en JSON, mais pas en JavaScript.
