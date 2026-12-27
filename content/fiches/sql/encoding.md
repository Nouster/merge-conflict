---
mot: ENCODING
titre: ENCODING
niveau: 2
voir_aussi: [STRING, CHAR, ESCAPE]
docs:
  - titre: Documentation PostgreSQL – Jeux de caractères
    url: https://www.postgresql.org/docs/current/multibyte.html
defis:
  - affirmation: "En UTF-8, une lettre accentuée prend toujours un seul octet."
    reponse: faux
    explication: "Le « é » prend deux octets en UTF-8."
    phrase: "Mélanger deux encodages : des accents s'affichent en « mojibake » (Ã©)."
  - affirmation: "Stocker en UTF-8 pour garder accents et emojis."
    reponse: vrai
    explication: "UTF-8 couvre l'ensemble des caractères usuels."
    phrase: "Stocker en UTF-8 pour garder accents et emojis."
---

## Définition

L'**encodage** indique comment un texte est transformé en octets pour être stocké. UTF-8 représente la plupart des lettres et des emojis, et l'encodage de la base ou de la connexion doit correspondre à celui des données.

## Analogie

Un code secret : si l'émetteur et le destinataire n'utilisent pas le même code, le message devient illisible.

## En pratique

```sql
SELECT 'é' AS lettre,
       LENGTH('é') AS caracteres,
       LENGTH(CAST('é' AS BLOB)) AS octets;  -- 1 caractère, 2 octets en UTF-8
```

## Pièges courants

- Mélanger deux encodages : des accents s'affichent en « mojibake » (Ã©).
- Croire que `LENGTH` compte toujours des octets : SQLite et PostgreSQL comptent des caractères, alors que MySQL compte des octets avec `LENGTH`.

## À retenir

- Un caractère n'est pas toujours un octet.
- Stocker en UTF-8 pour garder accents et emojis.
