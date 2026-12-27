---
mot: TOAST
titre: TOAST (stockage des grandes valeurs)
niveau: 3
voir_aussi: [BLOB, PAGE, CACHE]
docs:
  - titre: Documentation PostgreSQL – Stockage TOAST
    url: https://www.postgresql.org/docs/current/storage-toast.html
defis:
  - affirmation: "TOAST est un mécanisme commun à tous les moteurs SQL."
    reponse: faux
    explication: "Le nom et le mécanisme sont propres à PostgreSQL."
    phrase: "Le mécanisme et son nom sont propres à PostgreSQL ; les autres moteurs déportent aussi les grandes valeurs, autrement."
  - affirmation: "SELECT * sur des gros textes force la lecture et la décompression de ces valeurs."
    reponse: vrai
    explication: "Les colonnes non demandées ne devraient pas être lues."
    phrase: "`SELECT *` sur une table avec de gros textes force la lecture et la décompression de ces valeurs."
---

## Définition

**TOAST** est le mécanisme de PostgreSQL qui compresse, puis déporte dans une table annexe, les valeurs trop grandes pour tenir dans une page (environ 2 kB). La ligne reste petite, et la grande valeur n'est lue que si on la demande.

## Analogie

Un dossier trop épais rangé dans une annexe de l'armoire : une fiche reste dans le classeur, et on va chercher le dossier seulement si on en a besoin.

## En pratique

```text
-- Taille réellement stockée d'une colonne (compressée ou déportée)
SELECT pg_column_size(description) FROM produit;

-- Ne lire que les colonnes utiles évite de charger les gros textes
SELECT id, nom FROM produit;
```

## Pièges courants

- `SELECT *` sur une table avec de gros textes force la lecture et la décompression de ces valeurs.
- Le mécanisme et son nom sont propres à PostgreSQL ; les autres moteurs déportent aussi les grandes valeurs, autrement.

## À retenir

- Les grandes valeurs sont compressées ou déportées automatiquement.
- Choisir les colonnes lues, plutôt que tout charger.
- `pg_column_size()` mesure la taille réellement stockée.
