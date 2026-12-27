---
mot: TOCHAR
titre: TOCHAR
niveau: 2
voir_aussi: [DATE, FORMAT]
docs:
  - titre: Documentation PostgreSQL – fonctions de formatage
    url: https://www.postgresql.org/docs/current/functions-formatting.html
defis:
  - affirmation: "TO_CHAR renvoie une date, pas un texte."
    reponse: faux
    explication: "Le résultat est un texte, mis en forme selon le modèle donné."
    phrase: "le résultat est un texte, qui ne se compare plus comme une date."
  - affirmation: "`TO_CHAR(valeur, 'format')` renvoie toujours un texte."
    reponse: vrai
    explication: "Le format choisit l'affichage, mais la valeur produite est une chaîne."
    phrase: "`TO_CHAR(valeur, 'format')` renvoie toujours un texte."
---

## Définition

**`TO_CHAR`** (nom sans tiret : TOCHAR) met une date ou un nombre en texte selon un format : `TO_CHAR(date, 'DD/MM/YYYY')`. Le résultat est un texte, il ne se compare plus comme une date ; SQLite n'a pas cette fonction et utilise `strftime`.

## Analogie

Écrire une date en toutes lettres sur un courrier officiel : le même instant, présenté selon une convention.

## En pratique

```text
-- PostgreSQL
SELECT TO_CHAR(DATE '2026-12-26', 'DD/MM/YYYY');   -- 26/12/2026
```

## Pièges courants

- Confondre `TO_CHAR` et une conversion : le résultat est un texte, qui ne se compare plus comme une date.
- Croire que le format `DD/MM/YYYY` s'écrit pareil dans SQLite : SQLite utilise `strftime('%d/%m/%Y', date)`.

## À retenir

- `TO_CHAR(valeur, 'format')` renvoie toujours un texte.
- Le format décrit l'affichage, pas le type du résultat.
- Pour trier ou comparer, on garde la date d'origine.
