---
mot: KEYSET
titre: Pagination par clé
niveau: 3
voir_aussi: [OFFSET, INDEX, LIMIT]
docs:
  - titre: Use The Index, Luke – Pagination sans OFFSET
    url: https://use-the-index-luke.com/no-offset
defis:
  - affirmation: "La pagination par clé permet de sauter directement à la page 500."
    reponse: faux
    explication: "Elle avance de page en page à partir de la dernière clé vue."
    phrase: "Vouloir sauter directement à la page 500 : la pagination par clé avance de page en page."
  - affirmation: "La pagination par clé reste rapide même loin dans les pages."
    reponse: vrai
    explication: "L'index va droit à la bonne clé."
    phrase: "La pagination par clé reste rapide même loin dans les pages."
---

## Définition

La **pagination par clé** (*keyset*) part de la **dernière clé affichée** : `WHERE id > 120 ORDER BY id LIMIT 20`. Au lieu de sauter des lignes comme `OFFSET`, l'index va directement au bon endroit.

## Analogie

Un marque-page : on reprend là où on s'est arrêté, sans recompter les pages.

## En pratique

```sql
CREATE TABLE article (id INTEGER PRIMARY KEY, titre TEXT);
INSERT INTO article (titre) VALUES ('a'), ('b'), ('c'), ('d');
SELECT id, titre FROM article WHERE id > 2 ORDER BY id LIMIT 2;   -- page après l'id 2
```

## Pièges courants

- Vouloir sauter directement à la page 500 : la pagination par clé avance de page en page.
- Trier sur une colonne non unique sans y ajouter l'identifiant : des lignes sont sautées.

## À retenir

- La pagination par clé reste rapide même loin dans les pages.
- On trie sur une colonne unique, ou on y ajoute l'identifiant.
