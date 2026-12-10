---
mot: PREDICAT
titre: Prédicat
niveau: 1
voir_aussi: [WHERE, AND, COMPARAISON, "NULL"]
docs:
  - titre: Documentation SQLite – Expressions
    url: https://www.sqlite.org/lang_expr.html
defis:
  - affirmation: "En SQL, une condition vaut toujours vrai ou faux."
    reponse: faux
    explication: "Elle peut aussi être inconnue, dès qu'un `NULL` s'en mêle."
    phrase: "Un prédicat peut être vrai, faux ou inconnu."
  - affirmation: "`WHERE` ne garde que les lignes où le prédicat est vrai."
    reponse: vrai
    explication: "Faux ou inconnu, la ligne est écartée."
    phrase: "`WHERE` ne garde que les lignes où le prédicat est vrai."
---

## Définition

Un **prédicat** est une condition évaluée pour **chaque ligne** : `prix > 10`, `ville = 'Lyon'`, `nom LIKE 'A%'`. `WHERE` garde les lignes où il est **vrai**.

## Analogie

La question d'un contrôle à l'entrée : « as-tu un billet ? ». Elle est posée à chaque personne, une par une.

## En pratique

```sql
CREATE TABLE produit (nom TEXT, prix REAL);
INSERT INTO produit VALUES ('Stylo', 2), ('Sac', 35), ('Mystère', NULL);
SELECT nom, prix > 10 AS cher FROM produit;  -- 0, 1 et NULL (inconnu)
SELECT nom FROM produit WHERE prix > 10;     -- Sac seulement
```

## Pièges courants

- Oublier le cas inconnu : avec un `NULL`, ni `prix > 10` ni `prix <= 10` n'est vrai.
- Écrire un prédicat qui dépend de l'ordre des lignes : chaque ligne est jugée seule.

## À retenir

- `WHERE` ne garde que les lignes où le prédicat est vrai.
- Un prédicat peut être vrai, faux ou inconnu.
