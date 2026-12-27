---
mot: TODATE
titre: TODATE
niveau: 2
voir_aussi: [TOCHAR, CAST, DATE]
docs:
  - titre: Documentation Oracle – TO_DATE
    url: https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/TO_DATE.html
defis:
  - affirmation: "`TO_DATE` convertit une date en texte."
    reponse: faux
    explication: "C'est l'inverse : elle lit un texte comme une date."
    phrase: "Nom sans tiret de la fonction qui lit un texte comme une date."
  - affirmation: "Le format du texte doit correspondre au format indiqué à `TO_DATE`."
    reponse: vrai
    explication: "Sinon la lecture échoue ou se trompe de jour et de mois."
    phrase: "Le format `YYYY-MM-DD` doit correspondre au texte."
---

## Définition

**`TO_DATE`**, écrit `TODATE` ici, est la fonction qui lit un texte comme une date, en précisant son format. Elle est présente dans Oracle et PostgreSQL.

## Analogie

C'est lire une date écrite à l'américaine ou à la française : sans savoir le format, on peut confondre le jour et le mois. L'analogie tient : le format est la clé de lecture.

## En pratique

```text
-- Oracle et PostgreSQL
SELECT TO_DATE('2026-12-26', 'YYYY-MM-DD') FROM dual;  -- Oracle
SELECT TO_DATE('2026-12-26', 'YYYY-MM-DD');            -- PostgreSQL
```

## Pièges courants

- Oublier le format : la lecture dépend des réglages du serveur.
- Croire que `TO_DATE` produit du texte : elle produit une date.

## À retenir

- `TO_DATE(texte, format)` : texte vers date.
- Le format doit correspondre exactement au texte.
- L'inverse est `TO_CHAR`.
- Nom sans tiret de la fonction qui lit un texte comme une date.
- Le format `YYYY-MM-DD` doit correspondre au texte.
