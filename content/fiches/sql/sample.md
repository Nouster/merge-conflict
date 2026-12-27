---
mot: SAMPLE
titre: SAMPLE
niveau: 1
voir_aussi: [SEED, LIMIT, DUMP]
docs:
  - titre: Documentation SQLite – SELECT
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "Un échantillon doit toujours contenir toute la table."
    reponse: faux
    explication: "Un échantillon est, par définition, une partie des données."
    phrase: "Un échantillon sert à tester sans risque."
  - affirmation: "Un petit échantillon permet de tester une requête sans risque pour les données réelles."
    reponse: vrai
    explication: "On teste sur une petite copie, pas sur la base de production."
    phrase: "`LIMIT` extrait un échantillon rapide."
---

## Définition

Un **échantillon** (*sample*) est un petit jeu de données, souvent représentatif, utilisé pour tester une requête ou un schéma sans toucher aux données réelles. `LIMIT` en extrait rapidement quelques lignes.

## Analogie

C'est la cuillère de sauce qu'on goûte avant de servir la marmite entière.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
INSERT INTO client (nom) VALUES ('Ada'), ('Alan'), ('Grace');

SELECT id, nom
FROM client
ORDER BY id
LIMIT 2;
```

## Pièges courants

- Oublier qu'un petit échantillon peut manquer des cas rares, comme les valeurs `NULL` ou les doublons.
- Tester une requête directement sur la base réelle au lieu d'un échantillon.

## À retenir

- Un échantillon sert à tester sans risque.
- `LIMIT` extrait un échantillon rapide.
- Vérifier que l'échantillon contient des cas variés.
