---
mot: REVERSE
titre: REVERSE
niveau: 2
voir_aussi: [LENGTH, SUBSTR, CONCAT]
docs:
  - titre: Documentation PostgreSQL – Fonctions de chaîne
    url: https://www.postgresql.org/docs/current/functions-string.html
defis:
  - affirmation: "`REVERSE` change l'ordre des lignes d'un résultat."
    reponse: faux
    explication: "Elle agit sur les caractères d'un texte, pas sur les lignes."
    phrase: "Renvoie un texte à l'envers."
  - affirmation: "`REVERSE('SQL')` donne `LQS`."
    reponse: vrai
    explication: "Les caractères sont pris dans l'ordre inverse."
    phrase: "`REVERSE('SQL')` donne `LQS`."
---

## Définition

**`REVERSE`** renvoie un texte à l'envers, caractère par caractère. Elle ne change rien à l'ordre des lignes d'un résultat.

## Analogie

C'est lire un mot dans un miroir : les lettres sont les mêmes, seul l'ordre change. L'analogie s'arrête là, car la fonction ne tient pas compte des accents composés.

## En pratique

```text
-- PostgreSQL et MySQL (SQLite ne l'a pas)
SELECT REVERSE('SQL');      -- LQS
SELECT REVERSE('merge');    -- egrem
```

## Pièges courants

- Croire qu'elle trie les lignes : c'est `ORDER BY` qui fait cela.
- Chercher `REVERSE` dans SQLite : il faut une fonction écrite à la main.

## À retenir

- `REVERSE` = texte à l'envers.
- Elle agit sur un texte, pas sur les lignes.
- Pour trier, utiliser `ORDER BY ... DESC`.
- Renvoie un texte à l'envers.
- `REVERSE('SQL')` donne `LQS`.
