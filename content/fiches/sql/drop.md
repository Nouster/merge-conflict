---
mot: DROP
titre: DROP
niveau: 1
voir_aussi: [CREATE, DELETE, TABLE]
docs:
  - titre: Documentation SQLite – DROP TABLE
    url: https://www.sqlite.org/lang_droptable.html
defis:
  - affirmation: "`DROP TABLE` vide la table mais garde sa structure."
    reponse: faux
    explication: "Il supprime tout : les lignes et la table elle-même."
    phrase: "`DROP TABLE` supprime la table et ses lignes."
  - affirmation: "`DROP TABLE IF EXISTS` ne fait pas d'erreur si la table n'existe pas."
    reponse: vrai
    explication: "Pratique dans un script relancé plusieurs fois."
    phrase: "`DROP TABLE IF EXISTS` ne fait pas d'erreur si la table manque."
---

## Définition

**`DROP`** détruit un objet de la base. **`DROP TABLE`** supprime la table **et toutes ses lignes** : il n'en reste rien.

## Analogie

Jeter le classeur entier à la benne, et pas seulement les feuilles qu'il contient.

## En pratique

```sql
CREATE TABLE brouillon (id INTEGER);
DROP TABLE brouillon;              -- la table n'existe plus
DROP TABLE IF EXISTS brouillon;    -- pas d'erreur
```

## Pièges courants

- Confondre `DROP` et `DELETE` : `DELETE` retire des lignes, `DROP` retire la table.
- Le lancer sans sauvegarde : on ne revient pas en arrière.

## À retenir

- `DROP TABLE` supprime la table et ses lignes.
- `DROP TABLE IF EXISTS` ne fait pas d'erreur si la table manque.
