---
mot: VALUE
titre: VALUE
niveau: 1
voir_aussi: [KEY, RECORD]
docs:
  - titre: "MDN – Glossaire : Value"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Value
defis:
  - affirmation: "En JSON, une valeur peut être un texte, un nombre, un objet ou un tableau."
    reponse: vrai
    explication: "C'est la liste des types qu'une valeur JSON peut prendre, avec aussi les booléens et null."
    phrase: "En JSON, une valeur peut être un texte, un nombre, un objet ou un tableau."
  - affirmation: "La clé est la donnée stockée, la valeur sert à la retrouver."
    reponse: faux
    explication: "C'est l'inverse : la clé sert à retrouver, la valeur porte la donnée."
    phrase: "Confondre la clé et la valeur : la clé sert à retrouver, la valeur est la donnée."
---

## Définition

Dans une paire clé/**valeur** (value), la valeur est la donnée stockée sous une clé. En HTML, l'attribut `value` donne le contenu initial d'un champ.

## Analogie

Un casier : la clé est l'étiquette, la valeur ce qu'il y a dedans.

## En pratique

```json
{
  "nom": "Ada",
  "langage": "JavaScript"
}
```

## Pièges courants

- Confondre la clé et la valeur : la clé sert à retrouver, la valeur est la donnée.
- Oublier les guillemets : en JSON, une chaîne de caractères doit être entre guillemets doubles.

## À retenir

- En JSON, une valeur peut être un texte, un nombre, un objet ou un tableau.
- Une paire clé/valeur : la clé identifie, la valeur porte la donnée.
