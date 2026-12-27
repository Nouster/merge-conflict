---
mot: AGE
titre: AGE
niveau: 2
voir_aussi: [EXTRACT, NOW]
docs:
  - titre: Documentation PostgreSQL – fonctions de date et d'heure
    url: https://www.postgresql.org/docs/current/functions-datetime.html
defis:
  - affirmation: "`AGE` existe dans SQLite comme dans PostgreSQL."
    reponse: faux
    explication: "SQLite et MySQL n'ont pas de fonction AGE : il faut soustraire les dates ou utiliser leur propre fonction."
    phrase: "`AGE` n'existe pas dans SQLite ni dans MySQL : il faut soustraire les dates ou utiliser leur fonction propre."
  - affirmation: "`AGE(date1, date2)` renvoie un intervalle en années, mois et jours."
    reponse: vrai
    explication: "Le résultat se lit directement, sans conversion en nombre de jours."
    phrase: "`AGE(date1, date2)` renvoie un intervalle en années, mois et jours."
---

## Définition

**`AGE`** est une fonction PostgreSQL qui mesure l'écart entre deux dates. Elle renvoie un intervalle lisible en années, mois et jours, là où une simple soustraction donne un nombre brut.

## Analogie

Dire « il y a deux ans et trois mois » plutôt que « 800 jours ». La fonction exprime l'écart dans les unités que l'on comprend. L'analogie s'arrête là : le calcul reste celui d'un intervalle, pas d'une durée en secondes.

## En pratique

```text
-- PostgreSQL
SELECT AGE(DATE '2024-06-01', DATE '2020-03-15');
-- résultat : 4 years 2 mons 17 days
```

## Pièges courants

- `AGE` n'existe pas dans SQLite ni dans MySQL : il faut soustraire les dates ou utiliser leur fonction propre.
- Lire le résultat comme un nombre : c'est un intervalle, pas un entier.

## À retenir

- `AGE(date1, date2)` renvoie un intervalle en années, mois et jours.
- Pour récupérer seulement les années, on combine avec `EXTRACT`.
- La syntaxe reste propre à PostgreSQL.
