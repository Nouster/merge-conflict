---
mot: SOFTDELETE
titre: SOFTDELETE
niveau: 2
voir_aussi: [DELETE, UPDATE, WHERE]
docs:
  - titre: Documentation PostgreSQL – UPDATE
    url: https://www.postgresql.org/docs/current/sql-update.html
defis:
  - affirmation: "Un effacement logique supprime la ligne de la table."
    reponse: faux
    explication: "La ligne reste, marquée comme effacée."
    phrase: "La ligne reste, marquée comme effacée."
  - affirmation: "Avec un effacement logique, il faut filtrer les lignes effacées dans chaque requête."
    reponse: vrai
    explication: "Sinon elles restent visibles partout."
    phrase: "Sinon elles restent visibles partout."
---

## Définition

Le **softdelete** consiste à marquer une ligne comme effacée, par exemple avec une colonne `supprime`, sans la retirer. On garde l'historique, et on peut revenir en arrière.

## Analogie

C'est une étiquette « hors service » posée sur un objet : il reste dans le placard, mais on ne l'utilise plus. L'analogie s'arrête là : rien ne protège la ligne contre une requête qui l'oublierait.

## En pratique

```sql
CREATE TABLE client (
  id INTEGER PRIMARY KEY,
  nom TEXT,
  supprime INTEGER NOT NULL DEFAULT 0
);
INSERT INTO client (id, nom) VALUES (1, 'Ada'), (2, 'Alan');

-- « Supprimer » Alan : on marque la ligne
UPDATE client SET supprime = 1 WHERE id = 2;

-- Les requêtes doivent filtrer
SELECT nom FROM client WHERE supprime = 0;
```

## Pièges courants

- Oublier le filtre dans une requête : la ligne effacée réapparaît.
- Croire qu'une clé unique reste valable : une ligne effacée occupe encore sa clé.

## À retenir

- Softdelete = marquer, pas retirer.
- Filtrer les lignes effacées dans chaque requête.
- Prévoir un moyen de purger réellement, si besoin.
- La ligne reste, marquée comme effacée.
- Sinon elles restent visibles partout.
