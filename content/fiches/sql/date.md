---
mot: DATE
titre: Date
niveau: 1
voir_aussi: [TYPE, TEXTE, BETWEEN]
docs:
  - titre: Documentation SQLite – Fonctions de date
    url: https://www.sqlite.org/lang_datefunc.html
defis:
  - affirmation: "`'10/12/2026'` est le format conseillé pour ranger une date."
    reponse: faux
    explication: "Il se trie mal ; le format ISO `'2026-12-10'` se trie dans l'ordre."
    phrase: "Ranger les dates au format `jj/mm/aaaa` : le tri et les comparaisons deviennent faux."
  - affirmation: "Au format année-mois-jour, l'ordre du texte est l'ordre du calendrier."
    reponse: vrai
    explication: "`'2026-01-31' < '2026-02-01'`."
    phrase: "Au format année-mois-jour, l'ordre du texte est l'ordre du calendrier."
---

## Définition

Une **date** se range au format **ISO** : `'2026-12-10'`, année puis mois puis jour. SQLite n'a pas de type date à part : il la range en texte et fournit des fonctions comme `date()`.

## Analogie

Un classeur trié par année, puis par mois, puis par jour : on trouve tout dans l'ordre.

## En pratique

```sql
CREATE TABLE commande (id INTEGER, jour TEXT);
INSERT INTO commande VALUES (1, '2026-01-31'), (2, '2026-02-01');
SELECT id FROM commande ORDER BY jour;                 -- 1 puis 2
SELECT date('2026-12-10', '+1 month');                 -- 2027-01-10
```

## Pièges courants

- Ranger les dates au format `jj/mm/aaaa` : le tri et les comparaisons deviennent faux.
- Oublier l'heure : `'2026-12-10 18:00'` n'est pas égal à `'2026-12-10'`.

## À retenir

- Au format année-mois-jour, l'ordre du texte est l'ordre du calendrier.
- `date()` calcule sur les dates.
