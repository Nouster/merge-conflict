---
mot: HISTORY
titre: HISTORY (table d'historique)
niveau: 3
voir_aussi: [CDC, MIGRATION, DATE]
docs:
  - titre: Microsoft – Tables temporelles
    url: https://learn.microsoft.com/en-us/sql/relational-databases/tables/temporal-tables
defis:
  - affirmation: "Une ligne d'historique avec valid_to à NULL est une version périmée."
    reponse: faux
    explication: "Un valid_to à NULL marque la version encore valide."
    phrase: "Un `valid_to` à NULL marque la version courante : oublier `OR valid_to IS NULL` exclut le client actuel."
  - affirmation: "Une table d'historique n'est pas une sauvegarde."
    reponse: vrai
    explication: "Elle garde les versions, mais ne protège pas d'une suppression qui touche aussi l'historique."
    phrase: "Une table d'historique n'est pas une sauvegarde : elle ne protège pas d'un `DELETE` qui touche aussi l'historique."
---

## Définition

Une table d'**historique** garde chaque version d'une ligne avec sa période de validité (`valid_from`, `valid_to`), au lieu d'écraser l'ancienne valeur. Une version courante a `valid_to` à NULL.

## Analogie

Un cadastre qui garde les anciens propriétaires avec leurs dates : on sait qui possédait le terrain à n'importe quelle date. Une table d'historique grossit, elle, à chaque changement.

## En pratique

```sql
CREATE TABLE client_history (id INTEGER, nom TEXT, valid_from TEXT, valid_to TEXT);
INSERT INTO client_history VALUES
  (1, 'Ada', '2024-01-01', '2025-03-01'),
  (1, 'Ada Lovelace', '2025-03-01', NULL);

-- Nom du client 1 à la date du 15 janvier 2025
SELECT nom FROM client_history
WHERE id = 1 AND valid_from <= '2025-01-15'
  AND (valid_to > '2025-01-15' OR valid_to IS NULL);
```

## Pièges courants

- Un `valid_to` à NULL marque la version courante : oublier `OR valid_to IS NULL` exclut le client actuel.
- Une table d'historique n'est pas une sauvegarde : elle ne protège pas d'un `DELETE` qui touche aussi l'historique.

## À retenir

- `valid_from` et `valid_to` bornent la période de validité d'une version.
- Une mise à jour ferme l'ancienne ligne, puis insère la nouvelle.
- SQL Server (tables temporelles) et MariaDB (versionnement système) gèrent cela nativement.
