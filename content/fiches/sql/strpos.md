---
mot: STRPOS
titre: STRPOS
niveau: 2
voir_aussi: [POSITION, SUBSTR, LENGTH]
docs:
  - titre: Documentation PostgreSQL – Fonctions de chaîne
    url: https://www.postgresql.org/docs/current/functions-string.html
defis:
  - affirmation: "`STRPOS` prend d'abord le texte cherché, puis le texte fouillé."
    reponse: faux
    explication: "C'est l'inverse : le texte fouillé vient en premier."
    phrase: "Le texte fouillé vient en premier."
  - affirmation: "`STRPOS('merge conflict', 'conflict')` donne 7."
    reponse: vrai
    explication: "Le texte fouillé est le premier argument, et « conflict » commence au 7e caractère."
    phrase: "`STRPOS('merge conflict', 'conflict')` donne 7."
---

## Définition

**`STRPOS`** est une fonction de PostgreSQL qui renvoie le rang d'un texte dans un autre. Le premier argument est le texte fouillé, le second le texte cherché. Si le texte cherché est absent, elle renvoie 0.

## Analogie

C'est chercher une page dans un livre en lisant le numéro de la page où le mot apparaît. L'analogie ne dit pas que le rang commence à 1, et non à 0.

## En pratique

```text
-- PostgreSQL (SQLite et MySQL utilisent d'autres noms)
SELECT STRPOS('merge conflict', 'conflict');  -- 7
SELECT STRPOS('merge conflict', 'git');       -- 0 : absent
```

## Pièges courants

- Inverser les arguments : on cherche le second dans le premier.
- Oublier que 0 signifie « absent », pas « au début ».

## À retenir

- `STRPOS(fouillé, cherché)`.
- Le rang commence à 1 ; 0 veut dire absent.
- `POSITION` fait la même chose en norme SQL.
- Le texte fouillé vient en premier.
- `STRPOS('merge conflict', 'conflict')` donne 7.
