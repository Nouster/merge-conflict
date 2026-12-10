---
mot: GUILLEMET
titre: Guillemets doubles
niveau: 1
voir_aussi: [APOSTROPHE, COLONNE]
docs:
  - titre: Documentation SQLite – Mots-clés et guillemets
    url: https://www.sqlite.org/lang_keywords.html
defis:
  - affirmation: "`WHERE ville = \"Lyon\"` compare la ville au texte Lyon dans toutes les bases."
    reponse: faux
    explication: "Les guillemets doubles désignent une colonne : il faut `'Lyon'`."
    phrase: "Écrire un texte entre guillemets doubles : SQLite le tolère parfois, PostgreSQL cherche une colonne."
  - affirmation: "Les guillemets doubles permettent un nom de colonne avec une espace."
    reponse: vrai
    explication: "`\"date commande\"` devient un nom valide."
    phrase: "Les guillemets doubles permettent un nom avec une espace."
---

## Définition

Les **guillemets doubles** entourent un **nom** (de table ou de colonne), pas un texte. Ils servent quand le nom contient une espace ou un mot réservé.

## Analogie

Un badge nominatif : il désigne quelqu'un, il ne contient pas de message.

## En pratique

```sql
CREATE TABLE commande ("date commande" TEXT, "order" INTEGER);
INSERT INTO commande VALUES ('2026-12-10', 1);
SELECT "date commande" FROM commande WHERE "order" = 1;
```

## Pièges courants

- Écrire un texte entre guillemets doubles : SQLite le tolère parfois, PostgreSQL cherche une colonne.
- Donner des noms qui en ont besoin : mieux vaut `date_commande`.

## À retenir

- Les guillemets doubles entourent un nom, l'apostrophe un texte.
- Les guillemets doubles permettent un nom avec une espace.
