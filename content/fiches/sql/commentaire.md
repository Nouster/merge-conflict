---
mot: COMMENTAIRE
titre: Commentaire
niveau: 1
voir_aussi: [REQUETE, SQL]
docs:
  - titre: Documentation SQLite – Commentaires
    url: https://www.sqlite.org/lang_comment.html
defis:
  - affirmation: "`--` commente jusqu'au point-virgule suivant."
    reponse: faux
    explication: "Il commente jusqu'à la fin de la ligne."
    phrase: "`--` commente jusqu'à la fin de la ligne."
  - affirmation: "`/* ... */` peut couvrir plusieurs lignes."
    reponse: vrai
    explication: "Pratique pour désactiver un bloc."
    phrase: "`/* ... */` peut couvrir plusieurs lignes."
---

## Définition

Un **commentaire** est du texte que la base **ignore**. `--` commente jusqu'à la fin de la ligne ; `/* ... */` peut s'étendre sur plusieurs lignes.

## Analogie

Une note au crayon dans la marge : elle aide le lecteur, elle ne change pas le texte.

## En pratique

```sql
-- Clients de Lyon, pour la tournée du lundi
CREATE TABLE client (nom TEXT, ville TEXT);
SELECT nom /* , ville */ FROM client WHERE ville = 'Lyon';
```

## Pièges courants

- Commenter ce que fait la requête au lieu de pourquoi : le SQL le dit déjà.
- Laisser des morceaux de requête en commentaire pendant des mois.

## À retenir

- `--` commente jusqu'à la fin de la ligne.
- `/* ... */` peut couvrir plusieurs lignes.
