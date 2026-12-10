---
mot: APOSTROPHE
titre: Apostrophe
niveau: 1
voir_aussi: [GUILLEMET, TEXTE, LIKE]
docs:
  - titre: Documentation SQLite – Mots-clés et guillemets
    url: https://www.sqlite.org/lang_keywords.html
defis:
  - affirmation: "En SQL, un texte s'écrit entre guillemets doubles : `\"Lyon\"`."
    reponse: faux
    explication: "Les guillemets doubles désignent un nom de colonne ; un texte s'écrit `'Lyon'`."
    phrase: "Écrire un texte entre guillemets doubles : la base cherche une colonne de ce nom."
  - affirmation: "Pour écrire une apostrophe dans un texte, on la double."
    reponse: vrai
    explication: "`'l''hôtel'` donne « l'hôtel »."
    phrase: "Pour écrire une apostrophe dans un texte, on la double."
---

## Définition

En SQL, un **texte** s'écrit entre **apostrophes** : `'Lyon'`. Pour mettre une apostrophe dans le texte, on la **double** : `'l''hôtel'`.

## Analogie

Les guillemets d'une citation dans un livre : ils disent où commence et où finit ce qui est cité.

## En pratique

```sql
CREATE TABLE lieu (nom TEXT);
INSERT INTO lieu VALUES ('Lyon'), ('l''hôtel de ville');
SELECT nom FROM lieu WHERE nom = 'l''hôtel de ville';
```

## Pièges courants

- Écrire un texte entre guillemets doubles : la base cherche une colonne de ce nom.
- Coller une saisie contenant une apostrophe dans une requête : elle casse la requête, ou pire.

## À retenir

- Un texte s'écrit entre apostrophes.
- Pour écrire une apostrophe dans un texte, on la double.
