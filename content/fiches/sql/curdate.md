---
mot: CURDATE
titre: CURDATE
niveau: 2
voir_aussi: [NOW, DATE, SYSDATE]
docs:
  - titre: Documentation MySQL – Fonctions de date et heure
    url: https://dev.mysql.com/doc/refman/8.0/en/date-and-time-functions.html
defis:
  - affirmation: "`CURDATE()` renvoie la date et l'heure exactes."
    reponse: faux
    explication: "Il ne renvoie que la date ; `NOW()` renvoie aussi l'heure."
    phrase: "Penser que `CURDATE()` contient l'heure : c'est `NOW()` qui la donne."
  - affirmation: "`CURDATE()` est la date du jour en MySQL."
    reponse: vrai
    explication: "Elle renvoie la date sans l'heure."
    phrase: "`CURDATE()` est la date du jour en MySQL."
---

## Définition

**`CURDATE()`** est une fonction MySQL qui renvoie la date du jour, sans l'heure. Pour une forme portable, `CURRENT_DATE` fonctionne aussi dans SQLite, PostgreSQL et MySQL.

## Analogie

Lire la date en haut d'un journal : on sait quel jour on est, pas à quelle heure il a été imprimé.

## En pratique

```text
-- MySQL
SELECT CURDATE();        -- par exemple 2026-12-26
-- Forme standard, aussi dans SQLite et PostgreSQL
SELECT CURRENT_DATE;
```

## Pièges courants

- Penser que `CURDATE()` contient l'heure : c'est `NOW()` qui la donne.
- Utiliser `CURDATE()` dans SQLite ou PostgreSQL : la fonction n'y existe pas, il faut `CURRENT_DATE`.

## À retenir

- `CURDATE()` est la date du jour en MySQL.
- `CURRENT_DATE` est la forme standard.
