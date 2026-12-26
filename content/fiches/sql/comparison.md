---
mot: COMPARISON
titre: COMPARISON
niveau: 1
voir_aussi: [WHERE, "NULL", FILTERING]
docs:
  - titre: Documentation SQLite – langage SQL
    url: https://www.sqlite.org/lang.html
defis:
  - affirmation: "WHERE prix = NULL renvoie les lignes où le prix est vide."
    reponse: faux
    explication: "Comparer à NULL donne « inconnu », pas « vrai » : on utilise IS NULL."
    phrase: "Comparer à NULL avec = ne trouve pas les valeurs vides : utiliser IS NULL."
  - affirmation: "Les opérateurs de comparaison sont =, <>, <, >, <= et >=."
    reponse: vrai
    explication: "Ce sont les tests standard entre deux valeurs."
    phrase: "Les comparaisons de base sont =, <>, <, >, <= et >=."
---

## Définition

Une **comparaison** teste une relation entre deux valeurs, par exemple `prix >= 4`, et renvoie vrai, faux ou inconnu. Dans un `WHERE`, seules les lignes où la condition est vraie sont gardées.

## Analogie

Un contrôleur de tickets qui laisse passer seulement ceux dont la date est « égale ou après » celle du jour : les autres restent à l'entrée.

## En pratique

```sql
CREATE TABLE produit (nom TEXT, prix REAL);
INSERT INTO produit (nom, prix) VALUES ('stylo', 1.5), ('cahier', 4.0), ('sac', 12.0);

SELECT nom
FROM produit
WHERE prix >= 4
ORDER BY nom;
```

## Pièges courants

- Écrire `prix = NULL` au lieu de `prix IS NULL`.
- Comparer un texte à un nombre sans y penser : le résultat dépend du type de la colonne.

## À retenir

- Comparer à NULL avec = ne trouve pas les valeurs vides : utiliser IS NULL.
- Les comparaisons de base sont =, <>, <, >, <= et >=.
- Dans un WHERE, seules les lignes où la condition est vraie sont gardées.
