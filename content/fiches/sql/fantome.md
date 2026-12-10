---
mot: FANTOME
titre: Lecture fantôme
niveau: 3
voir_aussi: [ISOLATION, NIVEAU, TRANSACTION]
docs:
  - titre: Documentation PostgreSQL – Niveaux d'isolation
    url: https://www.postgresql.org/docs/current/transaction-iso.html
defis:
  - affirmation: "Une lecture fantôme, c'est lire une ligne qu'une autre transaction n'a pas encore validée."
    reponse: faux
    explication: "Ça, c'est une lecture sale."
    phrase: "Une lecture fantôme fait apparaître de nouvelles lignes entre deux lectures."
  - affirmation: "Le niveau `SERIALIZABLE` empêche les lectures fantômes."
    reponse: vrai
    explication: "Il fait comme si les transactions passaient l'une après l'autre."
    phrase: "Le niveau `SERIALIZABLE` empêche les lectures fantômes."
---

## Définition

Une **lecture fantôme** arrive quand une transaction relance la **même requête** et voit apparaître (ou disparaître) des **lignes** qu'une autre transaction a insérées ou supprimées entre-temps.

## Analogie

Compter les invités dans une salle, recompter cinq minutes plus tard et trouver un de plus : quelqu'un est entré entre-temps.

## En pratique

```sql
CREATE TABLE commande (id INTEGER PRIMARY KEY, montant REAL);
BEGIN;
SELECT count(*) FROM commande WHERE montant > 100;   -- 0
-- une autre transaction insère et valide une commande à 150 ici…
SELECT count(*) FROM commande WHERE montant > 100;   -- 1 à un niveau permissif : un fantôme
COMMIT;
```

## Pièges courants

- La confondre avec la lecture sale, qui voit des données jamais validées.
- Calculer un total en deux requêtes séparées à un niveau d'isolation faible.

## À retenir

- Une lecture fantôme fait apparaître de nouvelles lignes entre deux lectures.
- Le niveau `SERIALIZABLE` empêche les lectures fantômes.
