---
mot: FORMAT
titre: FORMAT
niveau: 2
voir_aussi: [TOCHAR, CONCAT]
docs:
  - titre: Documentation PostgreSQL – fonctions de chaîne
    url: https://www.postgresql.org/docs/current/functions-string.html
defis:
  - affirmation: "format existe dans SQLite comme dans PostgreSQL."
    reponse: faux
    explication: "format est une fonction PostgreSQL ; SQLite a printf."
    phrase: "Croire que `format` existe partout : c'est une fonction PostgreSQL, SQLite utilise `printf` ou la concaténation `||`."
  - affirmation: "`format` remplace les `%s` du gabarit par les arguments, dans l'ordre."
    reponse: vrai
    explication: "Le premier %s reçoit le premier argument, le second %s le suivant."
    phrase: "`format` remplace les `%s` du gabarit par les arguments, dans l'ordre."
---

## Définition

**`format`** (PostgreSQL) compose un texte à partir d'un gabarit : chaque `%s` est remplacé par l'argument suivant. C'est pratique pour construire un message sans enchaîner des `||`.

## Analogie

Un formulaire imprimé avec des cases à remplir : le gabarit reste fixe, seules les valeurs changent.

## En pratique

```text
-- PostgreSQL
SELECT format('Bonjour %s, votre commande %s est prête.', 'Ada', 42);
-- résultat : Bonjour Ada, votre commande 42 est prête.
```

## Pièges courants

- Croire que `format` existe partout : c'est une fonction PostgreSQL, SQLite utilise `printf` ou la concaténation `||`.
- Oublier qu'un argument NULL devient une chaîne vide dans `format`, là où `||` donne NULL.

## À retenir

- `format` remplace les `%s` du gabarit par les arguments, dans l'ordre.
- Le gabarit évite de découper le texte en morceaux.
- La syntaxe appartient à PostgreSQL.
