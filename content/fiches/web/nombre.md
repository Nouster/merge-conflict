---
mot: NOMBRE
titre: Nombre en JSON
niveau: 1
voir_aussi: [JSON, GUILLEMETS, SYNTAXE]
docs:
  - titre: MDN – Travailler avec JSON
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Core/Scripting/JSON
defis:
  - affirmation: "`\"42\"` et `42` sont la même valeur en JSON."
    reponse: faux
    explication: "L'un est un texte, l'autre un nombre."
    phrase: "`\"42\"` est un texte, `42` un nombre."
  - affirmation: "JSON ne fait pas de différence entre entier et décimal."
    reponse: vrai
    explication: "Un seul type : nombre."
    phrase: "JSON n'a qu'un type de nombre, entier ou décimal."
---

## Définition

En JSON, un **nombre** s'écrit **sans guillemets** : `42`, `3.14`, `-7`. Entre guillemets, `"42"` devient un texte. JSON n'a qu'un type de nombre, entier ou décimal.

## Analogie

Un prix écrit sur une étiquette : « 12 » se calcule, « douze » se lit.

## En pratique

```json
{ "quantite": 3, "prix": 12.5, "code": "0042" }
```

## Pièges courants

- Mettre un nombre entre guillemets, puis s'étonner que `"3" + 1` donne `"31"` en JavaScript.
- Écrire un code postal ou un numéro avec des zéros devant comme nombre : les zéros sautent.

## À retenir

- `"42"` est un texte, `42` un nombre.
- JSON n'a qu'un type de nombre, entier ou décimal.
